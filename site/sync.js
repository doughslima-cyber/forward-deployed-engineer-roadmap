// Login opcional com Google: guarda o progresso em users/{uid} no Firestore
// para a pessoa continuar de qualquer aparelho. Sem login, nada muda: o
// progresso fica só no localStorage (app.js).
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, onAuthStateChanged,
  signInWithPopup, signInWithRedirect, signOut,
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, onSnapshot,
  arrayUnion, arrayRemove, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const P = window.RoadmapProgress;
const box = document.getElementById("account");

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "pt-BR";
const db = getFirestore(app);

let ref = null;      // documento da pessoa logada
let unsub = null;    // listener do documento
let ready = false;   // progresso local já mesclado com o da conta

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

const union = (a, b) => Array.from(new Set([...a, ...b]));
const sameSet = (a, b) => a.length === b.length && b.every((x) => a.includes(x));

onAuthStateChanged(auth, async (user) => {
  if (unsub) { unsub(); unsub = null; }
  ready = false;
  ref = null;
  if (!user) {
    delete document.body.dataset.signedIn;
    render("out");
    return;
  }
  document.body.dataset.signedIn = "1";
  render("syncing");
  ref = doc(db, "users", user.uid);
  try {
    // Junta o que já estava neste navegador com o que está na conta.
    const snap = await getDoc(ref);
    const remote = (snap.exists() && snap.data().done) || [];
    const merged = union(P.ids(), remote);
    if (!snap.exists() || !sameSet(merged, remote)) {
      await setDoc(ref, { done: merged, updatedAt: serverTimestamp() });
    }
    P.apply(merged);
    ready = true;
    render("in", user);
    // Reflete aqui o que for marcado em outro aparelho.
    unsub = onSnapshot(ref, (s) => {
      if (s.metadata.hasPendingWrites) return;
      P.apply((s.exists() && s.data().done) || []);
    }, (err) => { console.error(err); render("error"); });
  } catch (err) {
    console.error(err);
    render("error");
  }
});

P.onToggle((id, checked) => {
  if (!ready || !ref) return;
  setDoc(ref, { done: checked ? arrayUnion(id) : arrayRemove(id), updatedAt: serverTimestamp() }, { merge: true })
    .catch((err) => { console.error(err); render("error"); });
});

P.onReset(() => {
  if (!ready || !ref) return;
  setDoc(ref, { done: [], updatedAt: serverTimestamp() })
    .catch((err) => { console.error(err); render("error"); });
});
