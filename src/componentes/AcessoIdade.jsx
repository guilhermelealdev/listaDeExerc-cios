import "./componentes.css"

export function AcessoIdade({idade}){
    if(typeof(idade)!=="number"){
        return(
            <div id="valorInvalido">
                <p>Valor inválido!</p>
            </div>
        )
    } else {
        const possuiAcesso = idade >=18 ? "Permitido" : "Negado"
        const classeAcesso =  idade >=18 ? "permitido" : "negado"

        return(
            <div className="card">
                <h2>Você tem {idade}</h2>
                <p className={classeAcesso}>Acesso {possuiAcesso}</p>
                {idade < 18 && <h2>Motivo: menor de idade</h2>}
            </div>
        )
    }
}