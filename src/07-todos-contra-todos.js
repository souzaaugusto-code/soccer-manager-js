// 7 - Todos contra todos

const times = [
  "Real Madrid",
  "Barcelona",
  "Corinthians",
  "Milan",
  "Inter de Milao",
];

const confrontos = [];

for (let i = 0; i < times.length; i += 1) {
  for (let j = i + 1; j < times.length; j += 1) {
    confrontos.push(`${times[i]} X ${times[j]}`);
  }
}

console.log(confrontos);
console.log(`Total de jogos: ${confrontos.length}`);
