import "./componentes.css"

export function EnderecoFormatado({rua, numero, cidade, estado, bairro}){
    if(typeof(rua) !== 'string' || typeof(numero) !== 'string' || typeof(cidade) !== 'string' || typeof(estado) !== 'string' || typeof(bairro) !== 'string' ){
        return(
            <div id="valorInvalido">
                <p>Valor inválido ! ! !</p>
            </div>
        )
    }else{
        const frase = `${bairro} rua ${rua} ${numero}, ${cidade} - ${estado}`
        return(
            <div className="card">
                <h2>{frase}</h2>
            </div>
        )
    }
}