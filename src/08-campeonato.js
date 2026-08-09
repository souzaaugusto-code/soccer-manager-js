// 8 - Campeonato

const times = [
  "Real Madrid",
  "Barcelona",
  "Corinthians",
  "Milan",
  "Inter de Milao",
];

const pontos = [];
const resultados = [];

for (let i = 0; i < times.length; i += 1) {
  pontos.push(0);
}

for (let i = 0; i < times.length; i += 1) {
  for (let j = i + 1; j < times.length; j += 1) {
    const golsTimeA = Math.floor(Math.random() * 6);
    const golsTimeB = Math.floor(Math.random() * 6);

    resultados.push(`${times[i]} ${golsTimeA} X ${golsTimeB} ${times[j]}`);

    if (golsTimeA > golsTimeB) {
      pontos[i] += 3;
    } else if (golsTimeB > golsTimeA) {
      pontos[j] += 3;
    } else {
      pontos[i] += 1;
      pontos[j] += 1;
    }
  }
}

let maiorPontuacao = 0;
let campeao = "";

for (let i = 0; i < pontos.length; i += 1) {
  if (pontos[i] > maiorPontuacao) {
    maiorPontuacao = pontos[i];
    campeao = times[i];
  }
}

console.log("=== RESULTADOS DOS JOGOS ===");
console.log(resultados);

console.log("\n=== TABELA DE PONTOS ===");
for (let i = 0; i < times.length; i += 1) {
  console.log(`${times[i]}: ${pontos[i]}`);
}

console.log(`\nCAMPEÃO: ${campeao} com ${maiorPontuacao} pontos!
`);
