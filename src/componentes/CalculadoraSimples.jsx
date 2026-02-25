import "./componentes.css"

export function CaluladoraSimples({valorA, valorB}){

    if(valorB === 0){
        return(
            <div className="card">
                <p>Valor indefinido (divisão por 0)</p>
            </div>
        );
    } else if( typeof(valorA) !== 'number'|| typeof(valorB) !== 'number'){
        return(
            <div id="valorInvalido">
                <p>Valores de tipos inválidos!</p>
            </div>
        );
    }else{
        return(
            <div className="card">
                <h2>{valorA} dividido por {valorB}:</h2>
                <p>{valorA}/{valorB} = {valorA/valorB}</p>
                { valorA%valorB !== 0 && <p>Resto: {valorA%valorB}</p>}
            </div>
        )
    }
}