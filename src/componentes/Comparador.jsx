import "./componentes.css";

export function Comparador({ valorA, valorB }) {
  if (typeof(valorA) !== "number" || typeof(valorB) !== "number") {
    return (
      <div id="valorInvalido">
        <p>Valor inválido</p>
      </div>
    );
  } else if (valorA === valorB) {
    return (
      <div className="card">
        <h2>Comparador:</h2>
        <p>
          {valorA} e {valorB} possuem o mesmo valor
        </p>
        <p>A diferença absoluta deles é {Math.abs(valorA - valorB)}</p>
      </div>
    );
  } else if (valorA > valorB) {
    return(
    <div className="card">
      <h2>Comparador:</h2>
      <p>
        Entre {valorA} e {valorB}, {valorA} tem maior valor.
      </p>
      <p>A diferença absoluta deles é {Math.abs(valorA - valorB)}</p>
    </div>
    );

  } else{
    return(
    <div className="card">
      <h2>Comparador:</h2>
      <p>
        Entre {valorA} e {valorB}, {valorB} tem maior valor.
      </p>
      <p>A diferença absoluta deles é {Math.abs(valorB - valorA)}</p>
    </div>
    )
  }
}
