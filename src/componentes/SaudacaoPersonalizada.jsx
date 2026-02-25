import './componentes.css'

export function SaudacaoPersonalizada({ nome, hora, minuto }) {
  const mensagem = () => {
    if (
      hora > 24 ||
      hora < 0 ||
      minuto >= 60 ||
      minuto < 0 ||
      typeof hora !== "number" ||
      typeof nome !== "string" ||
      typeof minuto !== "number"
    ) {
      return "Valor inválido";
    } else if (hora <= 11 && minuto <= 59) {
      return `Bom dia, ${nome}! ☀️`;
    } else if (hora >= 13 && minuto <= 59 && hora < 18) {
      return `Boa tarde, ${nome}! 🌤️`;
    } else {
      return `Boa noite, ${nome}! 🌙`;
    }
  };
  return (
    <div >
        {mensagem() !== "Valor inválido" &&
          <h1 id="mensagem">{mensagem()} Já são {hora}:{minuto === 0 ? `${minuto}0` : minuto < 10 ? `0${minuto}` : minuto}</h1>}
        {mensagem() === "Valor inválido" && <h1 id="valorInvalido">{mensagem()}</h1>}
    </div>
  );
}
