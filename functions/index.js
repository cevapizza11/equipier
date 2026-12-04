// ════════════════════════════════════════════════════════════
//  Notifications push — Espace équipier Moule & Smile
//  Projet Firebase : pointagemarmitebleue
//  Envoie des notifications (FCM Web Push) quand il se passe quelque chose.
// ════════════════════════════════════════════════════════════
const { onDocumentCreated, onDocumentUpdated } = require("firebase-functions/v2/firestore");
const { setGlobalOptions } = require("firebase-functions/v2");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");

initializeApp();
const db = getFirestore();
const fcm = getMessaging();
setGlobalOptions({ region: "europe-west1", maxInstances: 5 });

const APP_URL = "https://cevapizza11.github.io/equipier/";
const ICON = "https://cevapizza11.github.io/equipier/icon-equipier-180.png";
const POSTES = { Moule:"🦪", Frite:"🍟", Bar:"🍺", Plonge:"🧼", Sauce:"🥣", Livraison:"🛵", Salle:"🍽️", Dessert:"🍮" };

function fT(m){ const h=Math.floor(m/60), mm=m%60; return (h<10?"0":"")+h+"h"+(mm?((mm<10?"0":"")+mm):""); }
function fDay(dk){ try{ return new Date(dk+"T12:00").toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}); }catch(e){ return dk; } }
function creneauTxt(d){ return `${fDay(d.dk)} · ${fT(d.s)}–${fT(d.e)} ${POSTES[d.poste]||""} ${d.poste||""}`.trim(); }

// Rôle réel de chaque équipier, lu sur sa fiche (jamais depuis le téléphone)
async function employeeRoles(){
  const snap = await db.collection("employees").get();
  const m = {}; snap.forEach(d => { m[d.id] = (d.data().role) || "equipier"; });
  return m;
}
// Récupère les jetons de notification selon des critères
async function collectTokens({ roles, empId, excludeEmpId } = {}){
  const [snap, roleMap] = await Promise.all([
    db.collection("pushTokens").get(),
    roles ? employeeRoles() : Promise.resolve(null)
  ]);
  const seen = new Set(); const out = [];
  snap.forEach(doc => {
    const t = doc.data(); if(!t || !t.token) return;
    const role = roleMap ? (roleMap[t.empId] || "equipier") : (t.role || "equipier");
    if(roles && !roles.includes(role)) return;
    if(empId && t.empId !== empId) return;
    if(excludeEmpId && t.empId === excludeEmpId) return;
    if(seen.has(t.token)) return; seen.add(t.token); out.push(t.token);
  });
  return out;
}

// Envoie une notif à une liste de jetons, nettoie les jetons morts
async function push(tokens, title, body){
  if(!tokens || !tokens.length){ console.log("Aucun destinataire pour:", title); return; }
  for(let i=0; i<tokens.length; i+=490){
    const batch = tokens.slice(i, i+490);
    let res;
    try{
      res = await fcm.sendEachForMulticast({
        tokens: batch,
        notification: { title, body },
        webpush: { notification: { icon: ICON, badge: ICON }, fcmOptions: { link: APP_URL } }
      });
    }catch(e){ console.error("Echec envoi:", e); continue; }
    res.responses.forEach(async (r, idx) => {
      if(r.success) return;
      const code = r.error && r.error.code;
      if(code === "messaging/registration-token-not-registered" || code === "messaging/invalid-argument"){
        const bad = batch[idx];
        const q = await db.collection("pushTokens").where("token","==",bad).get();
        q.forEach(doc => doc.ref.delete().catch(()=>{}));
      }
    });
  }
}

// Noms lisibles
function nomDe(d){ return d.empNom || "Un équipier"; }

// ── Nouvelle demande déposée par un équipier ─────────────────
exports.surNouvelleDemande = onDocumentCreated("demandes/{id}", async (event) => {
  const d = event.data && event.data.data(); if(!d) return;
  if(d.empId === "TEST") return;
  if(d.type === "echange_offre"){
    // tous les équipiers (sauf l'auteur) + le chef : un créneau à reprendre
    const tokens = await collectTokens({ roles:["equipier","chef"], excludeEmpId:d.empId });
    await push(tokens, "🔄 Un créneau à reprendre", `${nomDe(d)} propose : ${creneauTxt(d)}`);
  } else if(d.type === "echange_reprise"){
    const tokens = await collectTokens({ roles:["chef"] });
    await push(tokens, "🤝 Reprise de créneau", `${nomDe(d)} veut reprendre le créneau de ${d.offreNom||"?"} (${creneauTxt(d)})`);
  } else if(d.type === "depannage"){
    const tokens = await collectTokens({ roles:["chef"] });
    await push(tokens, "🆘 Dépannage", `${nomDe(d)} se propose pour couvrir : ${creneauTxt(d)}`);
  } else if(d.type === "conge"){
    const tokens = await collectTokens({ roles:["chef"] });
    await push(tokens, "🏖️ Demande de congé", `${nomDe(d)} : du ${fDay(d.start)} au ${fDay(d.end)}`);
  } else if(d.type === "indispo"){
    const tokens = await collectTokens({ roles:["chef"] });
    await push(tokens, "🚫 Indisponibilité", `${nomDe(d)} : du ${fDay(d.start)} au ${fDay(d.end)}`);
  }
});

// ── Réponse du responsable (acceptée / refusée) ──────────────
exports.surReponseDemande = onDocumentUpdated("demandes/{id}", async (event) => {
  const before = event.data.before.data(), after = event.data.after.data();
  if(!before || !after) return;
  if((before.statut||"en_attente") === (after.statut||"en_attente")) return; // pas de changement de statut
  if(after.empId === "TEST") return;
  const st = after.statut;
  if(st !== "acceptee" && st !== "refusee") return;
  const tokens = await collectTokens({ empId: after.empId });
  const quoi = { conge:"congé", indispo:"indisponibilité", depannage:"dépannage", echange_offre:"échange", echange_reprise:"reprise de créneau" }[after.type] || "demande";
  const verdict = st === "acceptee" ? "acceptée ✅" : "refusée ❌";
  await push(tokens, `Ta demande de ${quoi} est ${verdict}`, "Ouvre ton espace pour voir le détail.");
});

// ── Nouvel arrêt de travail déposé ───────────────────────────
exports.surNouvelArret = onDocumentCreated("arrets/{id}", async (event) => {
  const d = event.data && event.data.data(); if(!d) return;
  if(d.empId === "TEST") return;
  const tokens = await collectTokens({ roles:["chef"] });
  await push(tokens, "🩺 Nouvel arrêt de travail", `${nomDe(d)} : du ${fDay(d.start)} au ${fDay(d.end)}`);
});

// ── Nouvelle absence créée → créneaux à couvrir pour l'équipe ─
exports.surNouvelleAbsence = onDocumentCreated("absences/{id}", async (event) => {
  const a = event.data && event.data.data(); if(!a) return;
  if(a.empId === "TEST") return;
  // On alerte tous les équipiers (sauf l'absent) + le chef : il y a des créneaux à couvrir
  const tokens = await collectTokens({ roles:["equipier","chef"], excludeEmpId:a.empId });
  await push(tokens, "🆘 Créneaux à couvrir", `Une absence a été ajoutée du ${fDay(a.start)} au ${fDay(a.end)}. Regarde le Dépannage.`);
});
