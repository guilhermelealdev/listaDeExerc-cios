import './componentes.css'

export function ParOuImpar({ valor }) {
    if(valor === undefined){
        return(
            <div>
                <h2 id="valorInvalido">Valor inválido</h2>
                <p>Nenhum número válido foi passado.</p>
            </div>
        )
    }

    const resto = valor % 2;
    const resultado = resto === 0 ? "Par" : "Ímpar";
    const classe = resto === 0 ? "par" : "impar";

    return (
        <section className="card">
            <h2>Par ou Ímpar</h2>
            <p>Numero: {valor}</p>
            <p>Resto da divisão por 2: {resto}</p>
            <p classsName={classe}>Resultado: {resultado}</p>
        </section>
    )
}
