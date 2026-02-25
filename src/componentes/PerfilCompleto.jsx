import "./componentes.css"

export function PerfilCompleto({
    nome,
    idade,
    email,
    telefone,
    rua,
    bairro,
    cidade,
    estado,
    principal,
    outra,
    numero
}){
    return(
        <div className="card">
            <h2>Olá, {nome}</h2>
            <h3>Dados:</h3>
            <ul>
                <li>idade: {idade}</li>
            </ul>
            <h3>Contatos:</h3>
            <ul>
                <li>Email: {email}</li>
                <li>Telefone: {telefone}</li>
            </ul>
            <h3>Endereço:</h3>
            <ul>
                <li>Número: {numero}</li>
                <li>Rua: {rua}</li>
                <li>Bairro: {bairro}</li>
                <li>Cidade: {cidade}</li>
                <li>Estado:{estado}</li>
            </ul>
            <h3>Habilidades:</h3>
            <ul>
                <li>Principal: {principal}</li>
                <li>Outra: {outra}</li>
            </ul>
        </div>
    )
}