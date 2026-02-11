export function Header({ game }) {
  const { wins, draws, losses } = game.stats;

  return (
    <header className="game-header">
      <div className="logo">
        <i className="fas fa-gamepad"></i>
        <h1>Kéo Búa Bao</h1>
      </div>

      <div className="stats">
        <div className="stat-item">
          <i className="fas fa-trophy"></i>
          <span>{wins}</span>
          <small>Thắng</small>
        </div>

        <div className="stat-item">
          <i className="fas fa-handshake"></i>
          <span>{draws}</span>
          <small>Hòa</small>
        </div>

        <div className="stat-item">
          <i className="fas fa-times-circle"></i>
          <span>{losses}</span>
          <small>Thua</small>
        </div>
      </div>
    </header>
  );
}
