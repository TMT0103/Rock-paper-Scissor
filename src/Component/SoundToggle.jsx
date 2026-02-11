export function SoundToggle({ game }) {
  const toggle = () => {
    game.setState(prev => {
      const newState = { ...prev, soundEnabled: !prev.soundEnabled };
      localStorage.setItem("rpsGameState", JSON.stringify(newState));
      return newState;
    });
  };

  return (
    <button
      className={`sound-toggle ${!game.soundEnabled ? "muted" : ""}`}
      onClick={toggle}
    >
      <i className={`fas fa-volume-${game.soundEnabled ? "up" : "mute"}`}></i>
    </button>
  );
}
