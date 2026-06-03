import './index.css';

function TablaPartidas({ partidas }) {
  return (
    <section className="scoreboard-panel borderOutSide">
      <div className="scoreboard-header borderInside">
        <h2 className="scoreboard-title">Partidas guardadas</h2>
      </div>
      <div className="scoreboard-body borderInside">
        {partidas.length === 0 ? (
          <p className="scoreboard-empty">Todavia no hay partidas guardadas.</p>
        ) : (
          <table className="scoreboard-table">
            <thead>
              <tr>
                <th>Jugador</th>
                <th>Tiempo</th>
                <th>Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {partidas.map((partida, index) => (
                <tr key={`${partida.nombre}-${partida.tiempo}-${index}`}>
                  <td>{partida.nombre || 'Sin nombre'}</td>
                  <td>{partida.tiempo}s</td>
                  <td>{partida.porcentaje}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}

export default TablaPartidas;
