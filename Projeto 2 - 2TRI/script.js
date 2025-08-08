const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado: "Durante uma missão, você encontra um monstro feroz. O que faz?",
    alternativas: [
      { texto: "Enfrento de frente com coragem.", deus: "Ares" },
      { texto: "Crio uma estratégia para enganá-lo.", deus: "Atena" }
    ]
  },
  {
    enunciado: "Seu lugar favorito no Acampamento Meio-Sangue seria...",
    alternativas: [
      { texto: "À beira do lago, sentindo a brisa.", deus: "Poseidon" },
      { texto: "Treinando com espadas e lanças.", deus: "Ares" }
    ]
  },
  {
    enunciado: "Qual dessas qualidades você mais valoriza?",
    alternativas: [
      { texto: "Sabedoria", deus: "Atena" },
      { texto: "Lealdade", deus: "Héstia" }
    ]
  },
  {
    enunciado: "Você se destaca mais quando está...",
    alternativas: [
      { texto: "Em batalhas e desafios físicos.", deus: "Ares" },
      { texto: "Em momentos de liderança e decisões.", deus: "Zeus" }
    ]
  },
  {
    enunciado: "Se tivesse um poder especial, seria...",
    alternativas: [
      { texto: "Controlar a água e os mares.", deus: "Poseidon" },
      { texto: "Manipular o clima e relâmpagos.", deus: "Zeus" }
    ]
  }
];

let atual = 0;
const pontuacao = {}; // Ex: { Ares: 2, Poseidon: 1 }

function mostraPergunta() {
  if (atual >= perguntas.length) {
    mostrarResultado();
    return;
  }

  const perguntaAtual = perguntas[atual];
  caixaPerguntas.textContent = perguntaAtual.enunciado;
  caixaAlternativas.innerHTML = "";

  perguntaAtual.alternativas.forEach(alternativa => {
    const botao = document.createElement("button");
    botao.textContent = alternativa.texto;
    botao.onclick = () => {
      const deus = alternativa.deus;
      pontuacao[deus] = (pontuacao[deus] || 0) + 1;
      atual++;
      mostraPergunta();
    };
    caixaAlternativas.appendChild(botao);
  });
}

function mostrarResultado() {
  caixaPerguntas.textContent = "Sua linhagem foi revelada!";
  caixaAlternativas.innerHTML = "";

  let maisPontos = 0;
  let deusFinal = "";

  for (const deus in pontuacao) {
    if (pontuacao[deus] > maisPontos) {
      maisPontos = pontuacao[deus];
      deusFinal = deus;
    }
  }

  const mensagens = {
    "Ares": "Você é filho de Ares, o Deus da guerra!",
    "Atena": "Você é filho de Atena, Deusa da sabedoria!",
    "Poseidon": "Você é filho de Poseidon, senhor dos mares!",
    "Zeus": "Você é filho de Zeus, o rei dos Deuses!",
    "Héstia": "Você é filho de Héstia, Deusa do lar e da lealdade!"
  };

  textoResultado.textContent = mensagens[deusFinal] || "Sua origem é um mistério até para os deuses...";
}

document.getElementById("tamanho-fonte").addEventListener("change", e => {
  const tamanho = e.target.value;
  const tamanhoFonte = tamanho === "pequena" ? "14px" : tamanho === "grande" ? "20px" : "16px";
  document.querySelector(".caixa-principal").style.fontSize = tamanhoFonte;
});

mostraPergunta();
