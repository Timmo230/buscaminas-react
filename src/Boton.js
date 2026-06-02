import './index.css';

function Boton({ gameStarted, startGame, detener }) {
    return (
        <div className="button-group">
            <button className={`play-button ${gameStarted ? "play-button-active" : ""}`} onClick={startGame}>Comienza la partida</button>
            <button className={`play-button ${!gameStarted ? "play-button-active" : ""}`} onClick={detener}>Detener partida</button>
        </div>
    );
}

export default Boton;
