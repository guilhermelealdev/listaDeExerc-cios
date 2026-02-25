import './componentes.css'

export function StatusUsuario({nome, status}){
    if((typeof(status) !== 'boolean' && status !== undefined) || typeof(nome) !== 'string' ){
        return(
            <div id="valorInvalido">
                <h2>ERRO DE VALORES!</h2>
                <p>Valores inválidos, por favor use Strings para nome e booleans ou undefined para status</p>
            </div>
        )
    } else{
        const estaOnline= status === undefined ? "Ausente": status ? "Online":"Offline"
        const classeStatus = status === undefined ? "ausente": status ? "online":"offline"

        return(
            <div className="cardStatus">
                <h1>{nome}:</h1>
                <p >Está {estaOnline}!</p>
                <div id={classeStatus}></div>
            </div>
        )
    }

    

}