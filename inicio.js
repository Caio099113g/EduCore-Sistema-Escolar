import { db } from "./firebase-config.js";

import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const formUsuario = document.getElementById("form-usuario");

const listaUsuarios = document.getElementById("lista-usuarios");

const nomeUsuario = document.getElementById("nome-usuario");

const tipoUsuario = document.getElementById("tipo-usuario");

const emailUsuario = document.getElementById("email-usuario");

const mensagemUsuario = document.getElementById("mensagem-usuario");

let usuarioEditando = null;

// CADASTRAR USUARIO

formUsuario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const nome = nomeUsuario.value.trim();

  const tipo = tipoUsuario.value;

  const email = emailUsuario.value.trim();

  if (nome === "") {
    mensagemUsuario.textContent = "Digite o nome do usuário.";

    return;
  }

  if (tipo === "") {
    mensagemUsuario.textContent = "Selecione o tipo do usuário.";

    return;
  }

  try {
    if (usuarioEditando === null) {
      await addDoc(collection(db, "usuarios"), {
        nome: nome,
        tipo: tipo,
        email: email,
      });

      mensagemUsuario.textContent = "Usuário salvo com sucesso.";
    } else {
      const usuarioRef = doc(db, "usuarios", usuarioEditando);

      await updateDoc(usuarioRef, {
        nome: nome,
        tipo: tipo,
        email: email,
      });

      mensagemUsuario.textContent = "Usuário atualizado.";

      usuarioEditando = null;
    }

    formUsuario.reset();

    carregarUsuarios();
  } catch (erro) {
    console.error(erro);

    mensagemUsuario.textContent = "Erro ao salvar usuário.";
  }
});

// LISTAR USUARIOS

async function carregarUsuarios() {
  try {
    listaUsuarios.innerHTML = "";

    const resultado = await getDocs(collection(db, "usuarios"));

    resultado.forEach(function (documento) {
      const usuario = documento.data();

      const linha = document.createElement("tr");

      linha.innerHTML = `
                <td>${usuario.nome}</td>

                <td>${usuario.tipo}</td>

                <td>${usuario.email}</td>

                <td>

                    <button
                        class="editar"
                        data-id="${documento.id}">
                        Editar
                    </button>

                    <button
                        class="excluir"
                        data-id="${documento.id}">
                        Excluir
                    </button>

                </td>
            `;

      listaUsuarios.appendChild(linha);
    });

    configurarBotoes();
  } catch (erro) {
    console.error(erro);
  }
}

// EDITAR E EXCLUIR

function configurarBotoes() {
  const botoesEditar = document.querySelectorAll(".editar");

  botoesEditar.forEach(function (botao) {
    botao.addEventListener("click", function () {
      const linha = botao.closest("tr");

      nomeUsuario.value = linha.children[0].textContent;

      tipoUsuario.value = linha.children[1].textContent;

      emailUsuario.value = linha.children[2].textContent;

      usuarioEditando = botao.dataset.id;

      mensagemUsuario.textContent = "Editando usuário.";
    });
  });

  const botoesExcluir = document.querySelectorAll(".excluir");

  botoesExcluir.forEach(function (botao) {
    botao.addEventListener("click", async function () {
      const confirmar = confirm("Deseja excluir este usuário?");

      if (!confirmar) {
        return;
      }

      try {
        await deleteDoc(doc(db, "usuarios", botao.dataset.id));

        carregarUsuarios();
      } catch (erro) {
        console.error(erro);

        mensagemUsuario.textContent = "Erro ao excluir usuário.";
      }
    });
  });
}
carregarUsuarios();
