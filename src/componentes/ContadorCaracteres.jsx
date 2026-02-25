import "./componentes.css";

export function ContadorCaracteres({ palavra }) {
  if (typeof palavra !== "string") {
    return (
      <div id="valorInvalido">
        <p>Valor inválido</p>
      </div>
    );
  } else {
    function palavraSeparada(palavraSeparada) {
        palavraSeparada = ""
      for (let i = 0; i !== palavra.length; ++i) {
        palavraSeparada += palavra.trim().split("").at(i) + " ";
      }
      return palavraSeparada
    }
    return (
      <div className="card">
        <h2>Tamanho de {palavra}</h2>
        <h3>Quantidade de caracteres: {palavra.length}</h3>
        <h3>Palavra espaçada: {palavraSeparada()}</h3>
      </div>
    );
  }
}
