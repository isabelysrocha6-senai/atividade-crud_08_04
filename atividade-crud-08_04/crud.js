import { db, collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from './firebaseConfig.js';
console.log("crud.js carregado!");
let editandoId = null;

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

async function carregar() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  const querySnapshot = await getDocs(collection(db, "usuarios"));
  console.log("querySnapshot size:", querySnapshot.size);

  querySnapshot.forEach((docSnap) => {
    console.log("docSnap:", docSnap.id, docSnap.data());
    //.
    const data = docSnap.data();

    const item = document.createElement("div");
    item.className = "item";

    const span = document.createElement("span");
    span.innerHTML = escapeHtml(data.nome);

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => editar(docSnap.id, data.nome));

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => excluir(docSnap.id));

    acoes.appendChild(btnEditar);
    acoes.appendChild(btnExcluir);

    item.appendChild(span);
    item.appendChild(acoes);

    lista.appendChild(item);
  });
}

async function salvar() {
  const input = document.getElementById("nome");
  const nome = input.value.trim();

  if (!nome) return alert("Digite algo!");

  if (editandoId) {
    await updateDoc(doc(db, "usuarios", editandoId), {
      nome: nome,
    });
    editandoId = null;
  } else {
    await addDoc(collection(db, "usuarios"), {
      nome: nome,
    });
  }

  input.value = "";
  carregar();
}

function editar(id, nome) {
  document.getElementById("nome").value = nome;
  editandoId = id;
}

async function excluir(id) {
  await deleteDoc(doc(db, "usuarios", id));
  carregar();
}

document.getElementById("btnSalvar").addEventListener("click", salvar);

carregar();