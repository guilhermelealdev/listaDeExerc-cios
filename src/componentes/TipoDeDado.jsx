export function TipoDeDado({valor, rotulo}){
    const valorString = String(valor);
    const tipoDeValor = typeof(valor);

    return(
        <div id="tipoDeValor">
            <h2>{rotulo} tem valor de {valorString}, sendo seu tipo {tipoDeValor}. </h2>
            <ul>
               {valor.length !== undefined && <li>{rotulo} tem o tamanho de {valor.length}</li>}
            </ul>
            <br />
        </div>
    )
}