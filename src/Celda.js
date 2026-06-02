function Celda({ valor = "", onCeldaClick, cellSize }) {
  return (
    <button
      className={`game-cell border border-2 border-dark-subtle fw-bold text-success ${valor !== "" ? "cell-open" : ""}`}
      style={{ height: cellSize }}
      onClick={onCeldaClick}
    >
      {valor === " " ? "\u00A0" : valor}
    </button>
  );
}

export default Celda;
