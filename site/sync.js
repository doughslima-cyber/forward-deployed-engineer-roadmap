// Login opcional com Google: guarda o progresso em users/{uid} no Firestore
// para a pessoa continuar de qualquer aparelho. Sem login, nada muda: o
// progresso fica só no localStorage (app.js).
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, onAuthStateChanged,
  signInWithPopup, signInWithRedirect, signOut,
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";
import {
  getFirestore, doc, setDoc, onSnapshot,
  arrayUnion, arrayRemove, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const P = window.RoadmapProgress;
const box = document.getElementById("account");
const OWNER_KEY = "roadmap-fde-ptbr:progress-owner";
function progressOwner() {
  try { return localStorage.getItem(OWNER_KEY); } catch { return null; }
}
function rememberOwner(uid) {
  try {
    if (uid) localStorage.setItem(OWNER_KEY, uid);
    else localStorage.removeItem(OWNER_KEY);
  } catch {}
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "pt-BR";
const db = getFirestore(app);

let ref = null;      // documento da pessoa logada
let unsub = null;    // listener do documento
let ready = false;   // já chegou o primeiro estado confirmado pelo servidor

function render(state, user) {
  box.hidden = false;
  box.dataset.state = state;
  if (state === "out") {
    box.innerHTML = '<button type="button" data-act="in">Entrar com Google</button>' +
      "<span>para salvar o progresso na sua conta e continuar em qualquer aparelho.</span>";
  } else if (state === "syncing") {
    box.innerHTML = "<span>Sincronizando seu progresso…</span>";
  } else if (state === "in") {
    box.innerHTML = '<span>Progresso salvo na conta <b></b>.</span>' +
      '<button type="button" data-act="out">Sair</button>';
    box.querySelector("b").textContent = user.email || user.displayName || "Google";
  } else if (state === "error") {
    box.innerHTML = "<span>Não foi possível sincronizar agora. Seu progresso continua salvo neste navegador.</span>" +
      '<button type="button" data-act="out">Sair</button>';
  }
}

box.addEventListener("click", async (e) => {
  const act = e.target.dataset && e.target.dataset.act;
  if (act === "in") {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      if (err.code === "auth/popup-blocked") return signInWithRedirect(auth, provider);
      if (err.code === "auth/popup-closed-by-user" || err.code === "auth/cancelled-popup-request") return;
      console.error(err);
      alert("Não foi possível entrar com Google. Tente de novo.");
    }
  } else if (act === "out") {
    await signOut(auth);
  }
});

onAuthStateChanged(auth, (user) => {
  if (unsub) { unsub(); unsub = null; }
  ready = false;
  ref = null;
  if (!user) {
    rememberOwner(null);
    delete document.body.dataset.signedIn;
    render("out");
    return;
  }
  document.body.dataset.signedIn = "1";
  render("syncing");
  ref = doc(db, "users", user.uid);
  // Junta o que já estava neste navegador com o que está na conta usando
  // arrayUnion, que é atômico no servidor: dois aparelhos entrando ao mesmo
  // tempo não apagam o progresso um do outro. As escritas deste cliente são
  // aplicadas em ordem, então o que for marcado durante a sincronização
  // (onToggle/onReset abaixo) entra depois desta importação.
  // Uma cópia já sincronizada pode estar atrasada em relação a outro aparelho.
  // Só importa progresso de visitante; recargas da mesma conta usam o servidor.
  const local = progressOwner() === user.uid ? [] : P.ids();
  if (local.length) {
    setDoc(ref, { done: arrayUnion(...local), updatedAt: serverTimestamp() }, { merge: true })
      .catch((err) => { console.error(err); render("error"); });
  }
  // A tela só é substituída pelo estado confirmado pelo servidor, que já
  // inclui as escritas deste aparelho e as de outros.
  unsub = onSnapshot(ref, (s) => {
    if (s.metadata.hasPendingWrites || s.metadata.fromCache) return;
    P.apply((s.exists() && s.data().done) || []);
    rememberOwner(user.uid);
    if (!ready) { ready = true; render("in", user); }
  }, (err) => { console.error(err); render("error"); });
});

P.onToggle((id, checked) => {
  if (!ref) return;
  setDoc(ref, { done: checked ? arrayUnion(id) : arrayRemove(id), updatedAt: serverTimestamp() }, { merge: true })
    .catch((err) => { console.error(err); render("error"); });
});

P.onReset(() => {
  if (!ref) return;
  setDoc(ref, { done: [], updatedAt: serverTimestamp() })
    .catch((err) => { console.error(err); render("error"); });
});
