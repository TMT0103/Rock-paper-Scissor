const choiceIcons = {
  Kéo: "fa-hand-scissors",
  Búa: "fa-hand-rock",
  Bao: "fa-hand-paper",
};

export function GameArena({ game }) {
  return (
    <div className="game-arena">
      {/* PLAYER */}
      <div className="player-section">
        <h3>
          <i className="fas fa-user"></i> Bạn
        </h3>

        <div className="choice-display">
          {game.playerChoice ? (
            <i
              className={`fas ${choiceIcons[game.playerChoice]}`}
            ></i>
          ) : (
            <i className="fas fa-question"></i>
          )}
        </div>

        <p className="choice-text">
          {game.playerChoice || "Chọn đi nào!"}
        </p>
      </div>

      {/* VS */}
      <div className="vs-section">
        <div className="vs-circle">VS</div>
        <div className="round-info">
          <i className="fas fa-dice"></i>
          <span>Ván: {game.rounds}</span>
        </div>
      </div>

      {/* COMPUTER */}
      <div className="computer-section">
        <h3>
          <i className="fas fa-robot"></i> Máy
        </h3>

        <div className="choice-display">
          {game.computerChoice ? (
            <i
              className={`fas ${choiceIcons[game.computerChoice]}`}
            ></i>
          ) : (
            <i className="fas fa-question"></i>
          )}
        </div>

        <p className="choice-text">
          {game.computerChoice || "Đang chờ..."}
        </p>
      </div>
    </div>
  );
}
