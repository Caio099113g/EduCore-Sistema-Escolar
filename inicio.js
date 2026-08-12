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

//salvar usuario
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
// lista de usuorios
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
// editar e excluir usuario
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
// faltas e notas
const formNotas = document.getElementById("form-notas");

const alunoSelect = document.getElementById("aluno-select");

const disciplinaSelect = document.getElementById("disciplina");

const notaInput = document.getElementById("nota");

const faltasInput = document.getElementById("faltas");

const listaNotas = document.getElementById("lista-notas");

formNotas.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const aluno = alunoSelect.options[alunoSelect.selectedIndex].text;

  const alunoId = alunoSelect.value;

  const disciplina = disciplinaSelect.value;

  const nota = Number(notaInput.value);

  const faltas = Number(faltasInput.value);

  if (nota < 0 || nota > 10) {
    alert("A nota deve estar entre 0 e 10.");

    return;
  }

  if (faltas < 0) {
    alert("O número de faltas não pode ser negativo.");

    return;
  }

  try {
    await addDoc(collection(db, "notas"), {
      alunoId: alunoId,
      aluno: aluno,
      disciplina: disciplina,
      nota: nota,
      faltas: faltas,
    });

    alert("Nota e faltas registradas com sucesso!");

    formNotas.reset();

    carregarNotas();
  } catch (erro) {
    console.error(erro);

    alert("Erro ao registrar nota.");
  }
});
// listar notas
async function carregarNotas() {
  try {
    listaNotas.innerHTML = "";

    const resultado = await getDocs(collection(db, "notas"));

    resultado.forEach(function (documento) {
      const registro = documento.data();

      let situacao = "Reprovado";

      if (registro.nota >= 6) {
        situacao = "Aprovado";
      }

      const linha = document.createElement("tr");

      linha.innerHTML = `

                <td>${registro.disciplina}</td>

                <td>${registro.nota}</td>

                <td>${registro.faltas}</td>

                <td>${situacao}</td>

            `;

      listaNotas.appendChild(linha);
    });
  } catch (erro) {
    console.error(erro);
  }
}
carregarNotas();
// fianceiros
const formFinanceiro = document.getElementById("form-financeiro");

const alunoFinanceiro = document.getElementById("aluno-financeiro");

const mesReferencia = document.getElementById("mes-de-referencia");

const valorInput = document.getElementById("valor");

const vencimentoInput = document.getElementById("vencimento");

const listaFinanceiro = document.getElementById("lista-financeiro");

formFinanceiro.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  const aluno = alunoFinanceiro.options[alunoFinanceiro.selectedIndex].text;

  const alunoId = alunoFinanceiro.value;

  const mes = mesReferencia.value;

  const valor = Number(valorInput.value);

  const vencimento = vencimentoInput.value;

  if (valor <= 0) {
    alert("O valor deve ser maior que zero.");

    return;
  }

  if (mes === "") {
    alert("Selecione o mes de referencia.");

    return;
  }

  if (vencimento === "") {
    alert("Informe a data de vencimento.");

    return;
  }

  try {
    await addDoc(collection(db, "financeiro"), {
      alunoId: alunoId,
      aluno: aluno,
      mes: mes,
      valor: valor,
      vencimento: vencimento,
      status: "Pendente",
    });

    alert("Boleto registrado com sucesso!");

    formFinanceiro.reset();

    carregarFinanceiro();
  } catch (erro) {
    console.error(erro);

    alert("Erro ao registrar boleto.");
  }
});
// listar financeiro
async function carregarFinanceiro() {
  try {
    listaFinanceiro.innerHTML = "";

    const resultado = await getDocs(collection(db, "financeiro"));

    resultado.forEach(function (documento) {
      const registro = documento.data();

      const linha = document.createElement("tr");

      const valorFormatado = Number(registro.valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      });

      let dataFormatada = registro.vencimento;

      if (registro.vencimento) {
        const partes = registro.vencimento.split("-");

        dataFormatada = `${partes[2]}/${partes[1]}/${partes[0]}`;
      }

      linha.innerHTML = `

                <td>${registro.aluno}</td>

                <td>${registro.mes}</td>

                <td>${valorFormatado}</td>

                <td>${dataFormatada}</td>

                <td>${registro.status}</td>

            `;

      listaFinanceiro.appendChild(linha);
    });
  } catch (erro) {
    console.error(erro);
  }
}
carregarFinanceiro();
