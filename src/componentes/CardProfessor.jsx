import "./componentes.css"

export function CardProfessor({nome, ativo, materia}){
    if(typeof(nome) !=='string' || typeof(ativo) !== 'boolean' || typeof(materia) !== 'string'){
        return(
            <div id="valorInvalido">
                <p>Valor inválido ! ! !</p>
            </div>
        )
    } else{
        const ehAtivo= ativo ? "Ativo":"Inativo"
        return(
            <div className="card">
                <h2>Olá, {nome}</h2>
                <p>Status: {ehAtivo}</p>
                {ativo === true && <p>Matéria atual: {materia}</p>}
            </div>
        )
    }
}