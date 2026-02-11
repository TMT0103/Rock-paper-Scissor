import { useState } from "react";
import Swal from "sweetalert2";
import { getComputerChoice } from "../util/ai";

export function useGameState() {
  const DEFAULT_STATE = {
    winStreak: 0,
    difficulty: "easy",
    soundEnabled: true,

    historyByDifficulty: {
      easy: [],
      medium: [],
      hard: [],
    },

    playerChoice: null,
    computerChoice: null,
  };

  const [state, setState] = useState(DEFAULT_STATE);

  const saveGameState = (newState) => {
    localStorage.setItem("rpsGameState", JSON.stringify(newState));
  };

  const loadGameState = () => {
    const saved = localStorage.getItem("rpsGameState");
    if (!saved) return;

    const parsed = JSON.parse(saved);

    setState({
      ...DEFAULT_STATE,
      ...parsed,
      historyByDifficulty: {
        ...DEFAULT_STATE.historyByDifficulty,
        ...(parsed.historyByDifficulty || {}),
      },
      roundsByDifficulty: {
        ...DEFAULT_STATE.roundsByDifficulty,
        ...(parsed.roundsByDifficulty || {}),
      },
    });
  };

  const play = (playerChoice) => {
    const currentHistory = state.historyByDifficulty[state.difficulty];

    const playerHistory = currentHistory.map((h) => h.player);

    const computerChoice = getComputerChoice(playerHistory, state.difficulty);

    let result = "Hòa";
    let winStreak = state.winStreak;

    if (playerChoice === computerChoice) {
      result = "Hòa";
      winStreak = 0;
    } else if (
      (playerChoice === "Kéo" && computerChoice === "Bao") ||
      (playerChoice === "Bao" && computerChoice === "Búa") ||
      (playerChoice === "Búa" && computerChoice === "Kéo")
    ) {
      result = "Thắng";
      winStreak++;
    } else {
      result = "Thua";
      winStreak = 0;
    }

    const newHistoryItem = {
      player: playerChoice,
      computer: computerChoice,
      result,
      time: new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const newState = {
      ...state,
      winStreak,
      playerChoice,
      computerChoice,

      historyByDifficulty: {
        ...state.historyByDifficulty,
        [state.difficulty]: [newHistoryItem, ...currentHistory.slice(0, 9)],
      },
    };

    setState(newState);
    saveGameState(newState);

    Swal.fire({
      title:
        result === "Thắng"
          ? "🎉 Chiến thắng!"
          : result === "Hòa"
            ? "🤝 Hòa!"
            : "😔 Thua!",
      icon:
        result === "Thắng" ? "success" : result === "Hòa" ? "warning" : "error",
      confirmButtonText: "Tiếp tục",
    });
  };

  const getStatsFromHistory = (history) => {
    return history.reduce(
      (acc, h) => {
        acc.rounds++;

        if (h.result === "Thắng") acc.wins++;
        if (h.result === "Hòa") acc.draws++;
        if (h.result === "Thua") acc.losses++;

        return acc;
      },
      { wins: 0, draws: 0, losses: 0, rounds: 0 },
    );
  };

  const currentHistory = state.historyByDifficulty[state.difficulty];

  const stats = getStatsFromHistory(currentHistory);

  return {
    ...state,
    history: currentHistory,
    stats, // thắng / hòa / thua
    rounds: stats.rounds, // 👈 số ván
    setState,
    play,
    loadGameState,
  };
}
