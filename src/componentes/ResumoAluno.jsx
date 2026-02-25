import "./componentes.css"

export function ResumoAluno({nome, notas}){

    const menorNota= Math.min(...notas);
    const maiorNota= Math.max(...notas);

    function calcularMedia(notasAnalisadas){
        let acumulador = 0;
        for(let i = 0; i != notasAnalisadas.length; ++i){
            acumulador =  acumulador + notasAnalisadas[i];
        }
        return acumulador/notasAnalisadas.length;
    }
    const media =calcularMedia(notas) < 5 ? "Reprovado" : calcularMedia(notas) < 7 ? "Recuperação" : calcularMedia(notas) < 9 ? "Aprovado" : "Parabéns!!"
    return(
        <div className="card">
            <h2>Notas de {nome}</h2>
            <h3>Média: {calcularMedia(notas)}</h3>
            <h3>Maior nota: {maiorNota}</h3>
            <h3>Menor nota: {menorNota}</h3>
            <h2>Classificação: {media}</h2>
        </div>
    )

}