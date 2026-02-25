import "./componentes.css"

export function DescontoProduto({valor, desconto}){
    if(typeof(valor) !== 'number' || typeof(desconto) !== "number" || valor < 0 || desconto < 0){
        return(
            <div id="valorInvalido">
                <p>Valor inválido !!!</p>
            </div>
        )
    }else{
        return(
            <div className="card">
                <h2>Calcular desconto de um produt0</h2>
                <p>Preço original: R${valor}</p>
                <p>Desconto: {desconto}%</p>
                <p>Cálculo: {valor} - ( {valor} x ({desconto}/100) ) = {valor - (valor*(desconto/100))}</p>
                <p>Preço final: R${valor - (valor*(desconto/100))}</p>
            </div>
        )
    }
}