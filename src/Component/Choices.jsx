export function Choices({ game }) {
  const buttons = [
    { label: "Búa", className: "rock" },
    { label: "Kéo", className: "scissors" },
    { label: "Bao", className: "paper" },
  ];

  return (
    <div className="choices-container">
      {buttons.map(btn => (
        <button
          key={btn.label}
          className={`choice-btn ${btn.className}`}
          onClick={() => game.play(btn.label)}
        >
          <span>{btn.label}</span>
        </button>
      ))}
    </div>
  );
}
