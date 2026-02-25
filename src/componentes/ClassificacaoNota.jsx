import "./componentes.css"

export function ClassificacaoNota({nota, nome}){
    if(typeof(nota) !== "number" || nota < 0){
        return(
            <div id="valorInvalido">
                <p>Valor inválido!</p>
            </div>
        )
    } else {
        const classificacao = nota < 5 ? "Reprovado" : nota < 7 ? "Recuperação" : nota < 9 ? "Aprovado" : "Parabéns!!"
        const classeClassificacao = nota < 5 ? "reprovado" : nota < 7 ? "recuperacao" : nota < 9 ? "aprovado" : "parabens"

        return(
            <div className="card">
                <h2>Situação da nota de {nome}</h2>
                    <p>Nota: {nota}</p>
                    <p id={classeClassificacao}>Status: {classificacao}</p>
            </div>
        )
    }
}