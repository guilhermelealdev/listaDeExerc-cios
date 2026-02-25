import "./componentes.css"

export function DobroTriplo({numero}){
    function dobro({numero}){
        return numero * 2
    }

    function triplo({numero}){
        return numero * 3
    }

    function aoQuadrado({numero}){
        return numero * numero 
    }

    if(typeof(numero) !== "number"){
        return(
            <div id="valorInvalido">
                <p>Valor Invalido!!!</p>
            </div>
        )
    } else {
        return(
            <div className="card">
                <h2 id="numeroOriginal">Operações com {numero}</h2>
                <h3>Dobro: {numero} x 2 = {dobro({numero})}</h3>
                <h3>Triplo: {numero} x 3 = {triplo({numero})}</h3>
                <h3>Ao quadrado: {numero} x {numero} = {aoQuadrado({numero})}</h3>
            </div>
        )
    }
}