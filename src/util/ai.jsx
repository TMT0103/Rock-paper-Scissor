export function getComputerChoice(playerHistory, difficulty) {
  const choices = ["Kéo", "Búa", "Bao"];

  if (difficulty === "easy") {
    return choices[Math.floor(Math.random() * 3)];
  }

  if (difficulty === "medium" && playerHistory.length) {
    if (Math.random() > 0.5) {
      return counter(playerHistory.at(-1));
    }
  }

  if (difficulty === "hard" && playerHistory.length >= 3) {
    const freq = { Kéo: 0, Búa: 0, Bao: 0 };
    playerHistory.forEach(c => freq[c]++);
    const most = Object.keys(freq).reduce((a, b) =>
      freq[a] > freq[b] ? a : b
    );
    if (Math.random() > 0.3) return counter(most);
  }

  return choices[Math.floor(Math.random() * 3)];
}

function counter(choice) {
  return { Kéo: "Búa", Búa: "Bao", Bao: "Kéo" }[choice];
}
