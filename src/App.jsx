import { useEffect } from "react";
import {Header} from "./Component/Header";
import {DifficultySelector} from "./Component/DifficultySelector";
import {GameArena} from "./Component/GameArena";
import {Choices} from "./Component/Choices";
import {History} from "./Component/History";
import {SoundToggle} from "./Component/SoundToggle";
import { useGameState } from "./hooks/useGameState";
import "./style.css"
function App() {
  const game = useGameState();

  useEffect(() => {
    game.loadGameState();
  }, []);

  return (
    <>
      <div className="particles" id="particles"></div>

      <div className="game-wrapper">
        <Header game={game} />
        <DifficultySelector game={game} />
        <GameArena game={game} />
        <Choices game={game} />
        <History game={game} />
      </div>

      <SoundToggle game={game} />
    </>
  );
}

export default App;
