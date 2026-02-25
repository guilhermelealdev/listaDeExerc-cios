import "./componentes.css";

export function CalculadoraIMC({ altura, peso }) {
  if (
    typeof (altura) !== "number" ||
    typeof(peso) !== "number" ||
    altura <= 0 ||
    peso <= 0
  ) {
    return (
      <div id="valorInvalido">
        <p>Valor inválido!</p>
      </div>
    );
  } else {
    const IMC = peso / (altura * altura);
    const resultadoImc =
      IMC < 24.9
        ? "Normal"
        : IMC < 29.9
          ? "Sobrepeso"
          : IMC < 39.9
            ? "Obesidade"
            : "Obesidade grave";
    return (
      <div className="card">
        <h2>Calculadora IMC</h2>
        <h3>Peso: {peso}</h3>
        <h3>Altura: {altura}</h3>
        <h3>IMC: {IMC.toFixed(2)}</h3>
        <h2>Resultado final: {resultadoImc}</h2>
      </div>
    );
  }
}
