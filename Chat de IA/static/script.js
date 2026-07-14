// estado local de todas as janelas (abas) abertas nesta sessão do navegador
const estado = {
  conversas: {},   // { id: [ {role, content}, ... ] }
  ordem: [],       // ordem das abas na tela
  ativa: null,     // id da conversa/aba selecionada no momento
};

let contadorJanelas = 0;
const nomesDasAbas = {}; // { id: "Janela 1" }

const elTabs = document.getElementById("tabs");
const elChat = document.getElementById("chat");
const elForm = document.getElementById("form");
const elInput = document.getElementById("input");
const btnNovaJanela = document.getElementById("btnNovaJanela");

function proximoNomeDeAba() {
  contadorJanelas += 1;
  return `Janela ${contadorJanelas}`;
}

function renderizarAbas() {
  elTabs.innerHTML = "";
  estado.ordem.forEach((id) => {
    const tab = document.createElement("div");
    tab.className = "tab" + (id === estado.ativa ? " ativa" : "");
    tab.dataset.id = id;

    const nome = document.createElement("span");
    nome.textContent = nomesDasAbas[id] || "Janela";

    const fechar = document.createElement("span");
    fechar.className = "fechar-aba";
    fechar.textContent = "×";
    fechar.title = "Fechar janela";
    fechar.addEventListener("click", (evento) => {
      evento.stopPropagation();
      fecharJanela(id);
    });

    tab.appendChild(nome);
    tab.appendChild(fechar);
    tab.addEventListener("click", () => selecionarJanela(id));

    elTabs.appendChild(tab);
  });
}

function renderizarChat() {
  elChat.innerHTML = "";
  const mensagens = estado.conversas[estado.ativa] || [];

  mensagens.forEach((mensagem) => {
    adicionarLinhaNaTela(mensagem.role, mensagem.content);
  });

  elChat.scrollTop = elChat.scrollHeight;
}

function adicionarLinhaNaTela(role, conteudo, pendente = false) {
  const linha = document.createElement("div");
  linha.className = `linha linha-${role}` + (pendente ? " pendente" : "");

  if (role === "user") {
    const prompt = document.createElement("span");
    prompt.className = "prompt-linha";
    prompt.textContent = "joao@chatbot:~$";
    linha.appendChild(prompt);
    linha.appendChild(document.createTextNode(conteudo));
  } else if (role === "assistant") {
    const prompt = document.createElement("span");
    prompt.className = "prompt-linha";
    prompt.textContent = "ia@chatbot:~$";
    linha.appendChild(prompt);
    linha.appendChild(document.createTextNode(conteudo));
  } else {
    linha.classList.add("linha-sistema");
    linha.textContent = conteudo;
  }

  elChat.appendChild(linha);
  elChat.scrollTop = elChat.scrollHeight;
  return linha;
}

function selecionarJanela(id) {
  estado.ativa = id;
  renderizarAbas();
  renderizarChat();
  elInput.focus();
}

async function abrirNovaJanela(mensagensIniciais) {
  const resposta = await fetch("/nova", { method: "POST" });
  const dados = await resposta.json();
  const id = dados.conversa_id;

  estado.conversas[id] = mensagensIniciais || [];
  estado.ordem.push(id);
  nomesDasAbas[id] = proximoNomeDeAba();
  selecionarJanela(id);
}

async function fecharJanela(id) {
  await fetch("/fechar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ conversa_id: id }),
  });

  delete estado.conversas[id];
  delete nomesDasAbas[id];
  estado.ordem = estado.ordem.filter((item) => item !== id);

  if (estado.ordem.length === 0) {
    // sem nenhuma janela aberta, cria uma nova automaticamente
    await abrirNovaJanela([]);
    return;
  }

  if (estado.ativa === id) {
    selecionarJanela(estado.ordem[estado.ordem.length - 1]);
  } else {
    renderizarAbas();
  }
}

elForm.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const mensagemUsuario = elInput.value.trim();
  if (!mensagemUsuario || !estado.ativa) return;

  const conversaId = estado.ativa;

  // mostrar a mensagem que o usuario enviou no chat
  estado.conversas[conversaId].push({ role: "user", content: mensagemUsuario });
  adicionarLinhaNaTela("user", mensagemUsuario);
  elInput.value = "";
  elInput.focus();

  const linhaPendente = adicionarLinhaNaTela("assistant", "digitando...", true);

  try {
    // enviar essa mensagem para a IA responder
    const resposta = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ conversa_id: conversaId, mensagem: mensagemUsuario }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      linhaPendente.textContent = `Erro: ${dados.erro || "algo deu errado"}`;
      linhaPendente.classList.remove("pendente");
      return;
    }

    // só atualiza a tela se o usuário ainda estiver nessa aba
    estado.conversas[conversaId].push({ role: "assistant", content: dados.resposta });

    if (estado.ativa === conversaId) {
      linhaPendente.innerHTML = "";
      const prompt = document.createElement("span");
      prompt.className = "prompt-linha";
      prompt.textContent = "ia@chatbot:~$";
      linhaPendente.appendChild(prompt);
      linhaPendente.appendChild(document.createTextNode(dados.resposta));
      linhaPendente.classList.remove("pendente");
    }
  } catch (erro) {
    linhaPendente.textContent = "Erro de conexão com o servidor.";
    linhaPendente.classList.remove("pendente");
  }
});

btnNovaJanela.addEventListener("click", () => abrirNovaJanela([]));

// atalho de teclado no estilo dos terminais linux: Ctrl+Shift+T abre nova janela
document.addEventListener("keydown", (evento) => {
  if (evento.ctrlKey && evento.shiftKey && evento.key.toLowerCase() === "t") {
    evento.preventDefault();
    abrirNovaJanela([]);
  }
});

// inicialização: hidrata o estado com as conversas que já existiam no servidor
(function inicializar() {
  const elDados = document.getElementById("dados-iniciais");
  const iniciais = elDados ? JSON.parse(elDados.textContent) : {};
  const ids = Object.keys(iniciais);

  if (ids.length === 0) {
    abrirNovaJanela([]);
    return;
  }

  ids.forEach((id) => {
    estado.conversas[id] = iniciais[id];
    estado.ordem.push(id);
    nomesDasAbas[id] = proximoNomeDeAba();
  });

  selecionarJanela(estado.ordem[0]);
})();