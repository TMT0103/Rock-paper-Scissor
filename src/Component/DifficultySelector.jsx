import Swal from "sweetalert2";

export function DifficultySelector({ game }) {
  const setDifficulty = (level) => {
    game.setState(prev => {
      const newState = { ...prev, difficulty: level };
      localStorage.setItem("rpsGameState", JSON.stringify(newState));
      return newState;
    });

    const msg = {
      easy: "Chế độ Dễ – AI chọn ngẫu nhiên",
      medium: "Trung Bình – AI học theo bạn",
      hard: "Khó – AI dự đoán hành vi 😈",
    };

    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "info",
      title: msg[level],
      showConfirmButton: false,
      timer: 2000,
    });
  };

  return (
    <div className="difficulty-selector">
      {["easy", "medium", "hard"].map(level => (
        <button
          key={level}
          className={`diff-btn ${game.difficulty === level ? "active" : ""}`}
          onClick={() => setDifficulty(level)}
        >
          {level === "easy" && "😊 Dễ"}
          {level === "medium" && "😐 Trung Bình"}
          {level === "hard" && "🔥 Khó"}
        </button>
      ))}
    </div>
  );
}
