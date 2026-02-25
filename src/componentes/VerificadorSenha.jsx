import "./componentes.css";

export function VerificadorSenha({senha}) {
  if (typeof(senha) !== "string") {
    return (
      <div id="valorInvalido">
        <p>Valor inválido ! ! !</p>
      </div>
    );
  } else {
    const nivelSenha =
      senha.length < 6
        ? "Fraca"
        : senha.length < 9
          ? "Média"
          : senha.length >= 10
            ? "Forte"
            : senha !== senha.toLowerCase()
              ? "Muito forte!"
              : senha.contains("number")
                ? "Muito forte!"
                : "Muito forte!";
    const classeSenha =
      senha.length < 6
        ? "fraca"
        : senha.length < 9
          ? "media"
          : senha.length >= 10
            ? "forte"
            : senha !== senha.toLowerCase()
              ? "muitoForte"
              : senha.contains("number")
                ? "muitoForte"
                : "muitoForte";
    return (
      <div className="cardSenha">
        <h2>Sua senha é:</h2>
        <h2 className={classeSenha}>{nivelSenha}</h2>
      </div>
    );
  }
}
