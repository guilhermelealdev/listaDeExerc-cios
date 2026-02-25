import "./componentes.css"

export function CartaoUsuario({nome, idade, email}){
    if(typeof(nome) !== "string" || typeof(email) !== "string" || typeof(idade) !== "number"){
        return(
            <div id="valorInvalido">
                <p>Valor inválido!!!</p>
            </div>
        )
    } else{
        return(
            <div className="card">
                <h2>Olá, {nome}!</h2>
                <h2>Sua idade atual: {idade}</h2>
                <h2>Seu email: {email}</h2>
            </div>
        )
    }

}