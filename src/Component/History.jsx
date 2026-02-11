import Swal from "sweetalert2";

const emoji = { Kéo: "✂️", Búa: "🪨", Bao: "📄" };

export function History({ game }) {
  const clearHistory = () => {
    Swal.fire({
      title: "Xóa lịch sử?",
      text: "Bạn có chắc muốn xóa toàn bộ lịch sử?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Xóa!",
      cancelButtonText: "Hủy",
    }).then((result) => {
      if (!result.isConfirmed) return;

      game.setState((prev) => {
        const newState = {
          ...prev,

          winStreak: 0,
          playerChoice: null,
          computerChoice: null,

          // 🔥 reset số ván RIÊNG cho difficulty hiện tại
          roundsByDifficulty: {
            ...prev.roundsByDifficulty,
            [prev.difficulty]: 0,
          },

          // 🔥 reset lịch sử RIÊNG cho difficulty hiện tại
          historyByDifficulty: {
            ...prev.historyByDifficulty,
            [prev.difficulty]: [],
          },
        };

        localStorage.setItem("rpsGameState", JSON.stringify(newState));
        return newState;
      });

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Đã xóa lịch sử",
        showConfirmButton: false,
        timer: 1500,
      });
    });
  };

  if (!game.history.length) {
    return (
      <div className="history-section">
        <p className="empty-history">Chưa có trận đấu nào</p>
      </div>
    );
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <h3>
          <i className="fas fa-history"></i> Lịch Sử
        </h3>
        <button className="clear-btn" onClick={clearHistory}>
          <i className="fas fa-trash"></i> Xóa
        </button>
      </div>

      <div className="history-list">
        {game.history.map((h, i) => (
          <div
            key={i}
            className={`history-item ${
              h.result === "Thắng"
                ? "win"
                : h.result === "Hòa"
                  ? "draw"
                  : "lose"
            }`}
          >
            <div>
              <strong>{h.player}</strong> {emoji[h.player]} vs{" "}
              {emoji[h.computer]} <strong>{h.computer}</strong>
            </div>
            <span className="time">{h.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
