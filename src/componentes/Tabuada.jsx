import "./componentes.css";

export function Tabuada({ numero }) {
  if (typeof numero !== "number") {
    return (
      <div id="valorInvalido">
        <p>Valor inválido!!!!!!!!!</p>
      </div>
    );
  } else {
    let linhas = [];

    for (let i = 1; i != 11; ++i) {
      if (i < 10) {
        linhas.push(
          <p>
            {numero} x {i} = {numero * i}
          </p>,
        );
      } else {
        linhas.push(
          <p id="numero">
            {numero} x {i} = {numero * i}
          </p>,
        );
      }
    }
    return <div className="tabuada">{linhas}</div>;
  }
}
