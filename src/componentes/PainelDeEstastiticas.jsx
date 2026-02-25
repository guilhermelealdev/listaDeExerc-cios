import "./componentes.css"

export function PainelDeEstatisticas({ dados }) {

    function calcularMedia(dadosAnalisados) {
        let acumulado = 0;
        for (let i = 0; i < dadosAnalisados.length; i++) {
            acumulado += dadosAnalisados[i];
        }
        return acumulado / dadosAnalisados.length;
    }

    function calcularSoma(dadosAnalisados) {
        let acumulado = 0;
        for (let i = 0; i < dadosAnalisados.length; i++) {
            acumulado += dadosAnalisados[i];
        }
        return acumulado;
    }

    const maiorDado = Math.max(...dados);
    const menorDado = Math.min(...dados);

    return (
        <div className="cardDados">
            <h2>Dados Analisados:</h2>
            <h3>Menor dado: {menorDado}</h3>
            <h3>Maior dado: {maiorDado}</h3>
            <h3>Soma de dados: {calcularSoma(dados)}</h3>
            <h3>Média de dados: {calcularMedia(dados)}</h3>
        </div>
    );
}