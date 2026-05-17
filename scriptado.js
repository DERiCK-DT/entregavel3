const personagensNaruto = [
  {
    nome: "Naruto",
    sobrenome: "Uzumaki",
    idade: 17,
    chakra: 100,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Genin",
  },
  {
    nome: "Sasuke",
    sobrenome: "Uchiha",
    idade: 17,
    chakra: 85,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Ninja Renegado",
  },
  {
    nome: "Sakura",
    sobrenome: "Haruno",
    idade: 17,
    chakra: 40,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Kakashi",
    sobrenome: "Hatake",
    idade: 31,
    chakra: 50,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Jonin",
  },
  {
    nome: "Gaara",
    sobrenome: null,
    idade: 17,
    chakra: 90,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Kazekage",
  },
  {
    nome: "Rock",
    sobrenome: "Lee",
    idade: 18,
    chakra: 20,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Hinata",
    sobrenome: "Hyuga",
    idade: 16,
    chakra: 45,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Chunin",
  },
  {
    nome: "Shikamaru",
    sobrenome: "Nara",
    idade: 17,
    chakra: 35,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Tsunade",
    sobrenome: null,
    idade: 55,
    chakra: 95,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Hokage",
  },
  {
    nome: "Jiraiya",
    sobrenome: null,
    idade: 54,
    chakra: 88,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Sannin",
  },
  {
    nome: "Orochimaru",
    sobrenome: null,
    idade: 54,
    chakra: 92,
    ehDaFolha: false,
    possuiKekkeiGenkai: false,
    nivel: "Sannin",
  },
  {
    nome: "Itachi",
    sobrenome: "Uchiha",
    idade: 21,
    chakra: 60,
    ehDaFolha: false,
    possuiKekkeiGenkai: true,
    nivel: "Ninja Renegado",
  },
  {
    nome: "Neji",
    sobrenome: "Hyuga",
    idade: 18,
    chakra: 55,
    ehDaFolha: true,
    possuiKekkeiGenkai: true,
    nivel: "Jonin",
  },
  {
    nome: "Tenten",
    sobrenome: null,
    idade: 18,
    chakra: 30,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Ino",
    sobrenome: "Yamanaka",
    idade: 17,
    chakra: 40,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Choji",
    sobrenome: "Akimichi",
    idade: 17,
    chakra: 75,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Kiba",
    sobrenome: "Inuzuka",
    idade: 17,
    chakra: 45,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Shino",
    sobrenome: "Aburame",
    idade: 17,
    chakra: 65,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Chunin",
  },
  {
    nome: "Sai",
    sobrenome: null,
    idade: 17,
    chakra: 50,
    ehDaFolha: true,
    possuiKekkeiGenkai: false,
    nivel: "Anbu",
  },
  {
    nome: "Temari",
    sobrenome: null,
    idade: 20,
    chakra: 70,
    ehDaFolha: false,
    possuiKekkeiGenkai: false,
    nivel: "Jonin",
  },
];

// 1. Selecione os personagens que possuem chakra estritamente maior que 80.
const ninjasPoderosos = personagensNaruto.filter((p) => p.chakra > 80);
console.log(ninjasPoderosos);

// 2. Liste o nome de todos os personagens que possuem Kekkei Genkai.
const listaKekkei = personagensNaruto
  .filter((p) => p.possuiKekkeiGenkai)
  .map((p) => p.nome);
console.log(listaKekkei);

// 3. Obtenha o chakra de todos os personagens que são "Ninja Renegado".
const chakraForaDaLei = personagensNaruto
  .filter((p) => p.nivel === "Ninja Renegado")
  .map((p) => p.chakra);
console.log(chakraForaDaLei);

// 4. Qual a soma total das idades de todos os personagens do vetor?
const somaIdades = personagensNaruto.reduce((acc, p) => acc + p.idade, 0);
console.log(somaIdades);

// 5. Crie um vetor com o nome dos personagens que possuem mais de 50 de chakra E são da Folha.
const eliteFolha = personagensNaruto
  .filter((p) => p.chakra > 50 && p.ehDaFolha)
  .map((p) => p.nome);
console.log(eliteFolha);

// 6. Nome do personagem com a maior e com a menor razão chakra-idade.
const maiorRazao = personagensNaruto.reduce((melhor, p) => {
  const razaoAtual = p.chakra / p.idade;
  const razaoMelhor = melhor.chakra / melhor.idade;

  return razaoAtual > razaoMelhor ? p : melhor;
}).nome;

const menorRazao = personagensNaruto.reduce((menor, p) => {
  const razaoAtual = p.chakra / p.idade;
  const razaoMenor = menor.chakra / menor.idade;

  return razaoAtual < razaoMenor ? p : menor;
}).nome;

console.log(
  maiorRazao,
  menorRazao,
  "mds eu NÃO FAÇO IDEIA DO QUE SIGNIFICA ESSAS COISASSSSS",
);

// 7. Crie um vetor com os personagens que possuem nível "Sannin".
const listaSannin = personagensNaruto.filter((p) => p.nivel === "Sannin");
console.log(listaSannin);

// 8. Filtre todos os personagens que NÃO são da Vila da Folha.
const naoFolha = personagensNaruto.filter((p) => p.ehDaFolha === false);
console.log(naoFolha);

// 9. Encontre todos os personagens que possuem sobrenome registrado.
const sobrenomeReg = personagensNaruto.filter((p) => p.sobrenome !== null);
console.log(sobrenomeReg);

// 10. Filtre os personagens que têm exatamente 17 anos.
const idade17 = personagensNaruto.filter((p) => p.idade === 17);
console.log(idade17);

// 11. Crie um vetor apenas com as idades dos personagens.
const idadeGeral = personagensNaruto.map((p) => p.idade);
console.log(idadeGeral, "serasi é isso?");

// 12. Gere um vetor de strings no formato: "Nome - Nível".
const nomeNivel = personagensNaruto.map((p) => `${p.nome} - ${p.nivel}`);
console.log(nomeNivel);

// 13. Crie um vetor de objetos contendo apenas nome e chakra de cada ninja.
const nomeChakra = personagensNaruto.map((p) => ({
  nome: p.nome,
  chakra: p.chakra,
}));
console.log(nomeChakra, "agora foiii: 13");

// 14. Gere um vetor com o "poder total" (chakra multiplicado pela idade) de cada personagem.
const poderTotal = personagensNaruto.map((p) => p.chakra * p.idade);
console.log(poderTotal, "acho que agora foi");

// 15. Crie um vetor de nomes de personagens (cuidado com os sem sobrenome).
const nomeCompleto = personagensNaruto.map((n) =>
  n.sobrenome !== null ? n.nome + " " + n.sobrenome : n.nome,
);

console.log(nomeCompleto, "deu certo, mas não foi facil e não ta tao claro");

// 16. Crie um vetor somente com os personagens da Folha que são menores de idade ( < 18).
const folhinha = personagensNaruto.filter(
  (p) => p.idade < 18 && p.ehDaFolha === true,
);
console.log(folhinha);

// 17. Quantos personagens possuem kekkei-genkai?
const qtsKekkei = personagensNaruto.filter((p) => p.possuiKekkeiGenkai).length;
console.log(qtsKekkei, "possuem kekkei  ");

// 18. One-liner: selecionar os chakras dos personagens que são Jonin.
const joninChakra = personagensNaruto
  .filter((c) => c.nivel === "Jonin")
  .map((p) => p.chakra);
console.log(
  joninChakra,
  "sei lá pq o prettier não deixou ser oneliner nao sei oq fazer",
);
// 19. Chakra total, média, menor e maior chakra.
const total = personagensNaruto.reduce((acc, p) => acc + p.chakra, 0);
const media = total / personagensNaruto.length;
const menor = personagensNaruto.reduce((menor, p) => {
  return p.chakra < menor ? p.chakra : menor;
}, personagensNaruto[0].chakra);
const maior = personagensNaruto.reduce((maior, p) => {
  return p.chakra > maior ? p.chakra : maior;
}, personagensNaruto[0].chakra);

console.log(total, media, menor, maior);
// MEU DEUS NÃO ENTENDI NADAAAAAAA DE MENOR E MAIOR PQP

// 20. Razão chakra-idade média dos Chunin.
const chunins = personagensNaruto.filter((p) => p.nivel === "Chunin");
const mediaRazao =
  chunins.reduce((acc, p) => acc + p.chakra / p.idade, 0) / chunins.length;
console.log(mediaRazao, "SEI LÁ ESSES REDUCE ME DESMIOLOU");
