import { useLocation } from 'react-router-dom';
import { useState } from "react";
import Celda from './Celda';
import Time from './Time';
import Boton from './Boton';
import TablaPartidas from './TablaPartidas';
import './index.css';


function Tablero(){

  const location = useLocation();
  const { nombre, tam } = location.state || {};

  const tamanio = Number(tam);
  const totalCeldas = tamanio * tamanio;

  //Tamanios de objetos
  const totalMinas = Math.floor(totalCeldas * 0.2);
  const minContentWidth = 300;
  const preferredBoardWidth = Math.min(440, Math.max(minContentWidth, tamanio * 44));
  const initialHudScale = Math.max(0.9, Math.min(1.25, preferredBoardWidth / 300));
  const initialHudMinWidth = Math.round(68 * initialHudScale);
  const initialHudPaddingX = Math.round(6 * initialHudScale);
  const initialEmojiSize = Math.round(42 * initialHudScale);
  const initialHudGap = Math.round(8 * initialHudScale);
  const hudWidth =
    initialHudMinWidth * 2 +
    initialEmojiSize +
    initialHudPaddingX * 4 +
    initialHudGap * 2 +
    48;
  const contentWidth = Math.max(preferredBoardWidth, hudWidth);
  const cellSize = Math.floor(contentWidth / tamanio);
  const boardWidth = cellSize * tamanio;
  const finalHudScale = Math.max(0.85, Math.min(1.2, boardWidth / 300));
  const finalHudFontSize = Math.round(30 * finalHudScale);
  const finalHudMinWidth = Math.round(68 * finalHudScale);
  const finalHudPaddingX = Math.round(6 * finalHudScale);
  const finalEmojiSize = Math.round(42 * finalHudScale);
  const finalHudGap = Math.round(8 * finalHudScale);
  const panelWidth = contentWidth + 32;
  //Fin de tamanios de objetos


  const [valuesGame, setValuesGame] = useState(Array(totalCeldas).fill(""));
  const [values, setValues] = useState(Array(totalCeldas).fill(""));
  const [partidas, setPartidas] = useState(() => JSON.parse(localStorage.getItem("partidas")) || []);

  const cells = values.map((item, index) => (
    <Celda
      key={index}
      valor={item}
      cellSize={cellSize}
      onCeldaClick={() => celdaSeleccionada(index)}
    />
  ));
  
  const [resetTime, setResetTime] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  // Button function
  const startGame = () => {
    const nuevoTablero = establecerMinas();
    setValuesGame(nuevoTablero);
    setValues(Array(totalCeldas).fill(""));
    setResetTime((prev) => prev + 1);
    setGameStarted(true);
  };

  const detener = () => {
    setGameStarted(false);
  }

  const comprobarVictoria = (valores) => {
    for (let i = 0; i < totalCeldas; i++) {
      if (valores[i] === "" && valuesGame[i] !== "*") return;
    }
    alert("¡Has ganado!");
    guardarPartida(resetTime, 100);
    setGameStarted(false);
  }

  const guardarPartida = (tiempo, porcentaje) => {
    const nuevaPartida = { nombre: nombre, tiempo: tiempo, porcentaje: porcentaje };
    const partidasActualizadas = [...partidas, nuevaPartida];
    setPartidas(partidasActualizadas);
    localStorage.setItem("partidas", JSON.stringify(partidasActualizadas));
  }

  const establecerMinas = () => {
    const tablero = Array(totalCeldas).fill("");
    let minasRestantes = totalMinas;
    let counter = 0;
    const porcentaje = totalMinas * 100 / totalCeldas;

    while (minasRestantes > 0) {
        const randomNumber = Math.floor(Math.random() * (100 - 0 + 1));
        if (randomNumber < porcentaje && tablero[counter] !== "*") {
            tablero[counter] = "*";
            minasRestantes--;
        }
        if(counter < totalCeldas - 1) counter++;
        else counter = 0;
    }

    for (let i = 0; i < totalCeldas; i++) {
        if(tablero[i] === "*") continue;

        let count = 0;
        if (i % tamanio > 0 && tablero[i - 1] === "*") count++; // izquierda
        if (i % tamanio < tamanio - 1 && tablero[i + 1] === "*") count++; // derecha

        if (i >= tamanio && tablero[i - tamanio] === "*") count++; // arriba
        if (i < totalCeldas - tamanio && tablero[i + tamanio] === "*") count++; // abajo

        if (i % tamanio > 0 && i >= tamanio && tablero[i - tamanio - 1] === "*") count++; // arriba-izquierda
        if (i % tamanio < tamanio - 1 && i >= tamanio && tablero[i - tamanio + 1] === "*") count++; // arriba-derecha

        if (i % tamanio > 0 && i < totalCeldas - tamanio && tablero[i + tamanio - 1] === "*") count++; // abajo-izquierda
        if (i % tamanio < tamanio - 1 && i < totalCeldas - tamanio && tablero[i + tamanio + 1] === "*") count++; // abajo-derecha

        tablero[i] = count.toString();
    }

    return tablero;
  };

  const celdaSeleccionada = (index) => {
    if (!gameStarted) return;

    const valoresNuevos = values.slice();

    const perder = (valores) => {
      let porcentaje = 0;
      alert("¡Has perdido!");
      for (let i = 0; i < totalCeldas; i++) {
        if (valores[i] !== "" && valuesGame[i] !== "*") porcentaje++;
      }
      porcentaje = Math.round(porcentaje * 100 / (totalCeldas - totalMinas));
      guardarPartida(resetTime, porcentaje);
      setValues(Array(totalCeldas).fill(""));
      setGameStarted(false);
      return null;
    }

    const abrirCasilla = (i) => {
      if (valoresNuevos[i] !== "") return;

      valoresNuevos[i] = valuesGame[i];
      if (valuesGame[i] === "*") return perder(valoresNuevos);

      if (valuesGame[i] === "0") {
        const casillasCercanas = [];
        if (i % tamanio > 0) casillasCercanas.push(i - 1);
        if (i % tamanio < tamanio - 1) casillasCercanas.push(i + 1);
        if (i >= tamanio) casillasCercanas.push(i - tamanio);
        if (i < totalCeldas - tamanio) casillasCercanas.push(i + tamanio);

        casillasCercanas.forEach(abrirCasilla);
      }
    };

    abrirCasilla(index);
    setValues(valoresNuevos);
    comprobarVictoria(valoresNuevos);
  };

  return (
    <div className="App">
      <div className="game-shell">
        <div
          className="game-panel borderOutSide"
          style={{ width: panelWidth }}
        >
          <div className="game-hud borderInside">
            <div className="game-status" style={{ gap: finalHudGap }}>
              <div
                className="lcdText text-danger borderInsideS"
                style={{
                  fontSize: finalHudFontSize,
                  minWidth: finalHudMinWidth,
                  paddingLeft: finalHudPaddingX,
                  paddingRight: finalHudPaddingX,
                }}
              >
                {totalMinas}
              </div>
              <div
                className="game-emoji borderInsideS"
                style={{ width: finalEmojiSize + finalHudPaddingX * 2, height: finalEmojiSize + finalHudPaddingX * 2 }}
              >
                <img src="acierto.png" style={{ width: finalEmojiSize }} alt='acierto'/>
              </div>
              <Time
                resetTime={resetTime}
                gameStarted={gameStarted}
                hudFontSize={finalHudFontSize}
                hudMinWidth={finalHudMinWidth}
                hudPaddingX={finalHudPaddingX}
              />
            </div>
          </div>
          <div className="game-board-frame borderInside">
            <div
              className="board-grid"
              style={{
                width: boardWidth,
                gridTemplateColumns: `repeat(${tamanio}, 1fr)`,
              }}
            >
              {cells}
            </div>
          </div>
        </div>
      </div>

      <Boton gameStarted={gameStarted} startGame={startGame} detener={detener} />
      <TablaPartidas partidas={partidas} />

    </div>
  );
}

export default Tablero;
