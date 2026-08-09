// 2 - Verificar patrocinador

const times = [
  "Real Madrid",
  "Barcelona",
  "Corinthians",
  "Milan",
  "Inter de Milao",
];

const patrocinadores = [
  ["Emirates", "Adidas", "HP"], // Real Madrid
  ["Nike", "Spotify", "Beko"], // Barcelona
  ["Neo Quimica", "Nike", "LINUXtips"], // Corinthians
  ["Puma", "Emirates", "MSC"], // Milan
  ["Nike", "Pirelli", "Lenovo"], // Inter de Milao
];

const possuiAdidas = patrocinadores[0].includes("Adidas");

console.log(possuiAdidas);