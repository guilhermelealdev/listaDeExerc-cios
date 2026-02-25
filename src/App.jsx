import "./App.css";
import { SaudacaoPersonalizada } from "./componentes/SaudacaoPersonalizada";
import { TipoDeDado } from "./componentes/TipoDeDado";
import { ParOuImpar } from "./componentes/ParOuImpar";
import { Comparador } from "./componentes/Comparador";
import { StatusUsuario } from "./componentes/StatusUsuario";
import { CaluladoraSimples } from "./componentes/CalculadoraSimples";
import { AcessoIdade } from "./componentes/AcessoIdade";
import { ClassificacaoNota } from "./componentes/ClassificacaoNota";
import { DobroTriplo } from "./componentes/DobroTriplo";
import { DescontoProduto } from "./componentes/DescontoProduto";
import { CartaoUsuario } from "./componentes/CartaoUsuario";
import { PerfilCompleto } from "./componentes/PerfilCompleto";
import { CardProfessor } from "./componentes/CardProfessor";
import { EnderecoFormatado } from "./componentes/EnderecoFormatado";
import { Tabuada } from "./componentes/Tabuada";
import { ContadorCaracteres } from "./componentes/ContadorCaracteres";
import { VerificadorSenha } from "./componentes/VerificadorSenha";
import { CalculadoraIMC } from "./componentes/CalculadoraIMC";
import { ResumoAluno } from "./componentes/ResumoAluno";
import { PainelDeEstatisticas } from "./componentes/PainelDeEstastiticas";

export default function App() {

  const pessoaUm ={
    dados: {
      idade: 19,
      nome: "João"
    },
    contato:{
      telefone: "22424243",
      email:"email.email"
    },  
    endereco:{
      estado:"sp",
      cidade:"sorocaba",
      bairro:"bairro",
      rua:"rua",
      numero:"123"
    },
    habilidades:{
      principal:"react",
      outra:"tricotar"
    }
}

const professorUm={
  nome:"Joaquim",
  materia:"React",
  ativo:true
}

const professorDois={
  nome:"Jonas",
  materia:"Js",
  ativo:false
}


  return (
    <>
      <SaudacaoPersonalizada nome="Joana" hora={10} minuto={59} />
      <SaudacaoPersonalizada nome="Joana" hora={16} minuto={1} />
      <SaudacaoPersonalizada nome="Joana" hora={24} minuto={0} />
      <SaudacaoPersonalizada nome="Joana" hora={25} minuto={0} />
      <br />
      <TipoDeDado valor="a" rotulo="letra" />
      <TipoDeDado valor={true} rotulo="valor booleano" />
      <TipoDeDado valor={123} rotulo="Int" />
      <TipoDeDado valor={[1, 2, (3)[(1, 2)]]} rotulo="array" />
      <br />
      <ParOuImpar valor={2} />
      <ParOuImpar valor={3} />
      <ParOuImpar valor="a" />
      <br />
      <Comparador valorA={10} valorB={20} />
      <Comparador valorA={10} valorB={10} />
      <Comparador valorA={10} valorB="a" />
      <br />
      <StatusUsuario nome="Joana" status={true} />
      <StatusUsuario nome="Marcos" status={false} />
      <StatusUsuario nome="Keile" status={undefined} />
      <StatusUsuario nome="afkadjfwkefw" status="a" />
      <br />

      <CaluladoraSimples valorA={123} valorB={0} />
      <CaluladoraSimples valorA={10} valorB={2} />
      <CaluladoraSimples valorA={10} valorB={3} />
      <CaluladoraSimples valorA={123} valorB="AFAF" />
      <br />

      <AcessoIdade idade={10} />
      <AcessoIdade idade={18} />
      <AcessoIdade idade="aCADAFAD" />
      <br />

      <ClassificacaoNota nome="João" nota={0} />
      <ClassificacaoNota nome="Mariana" nota={8} />
      <ClassificacaoNota nome="Ana" nota={6} />
      <ClassificacaoNota nome="Martins" nota="ababab" />
      <ClassificacaoNota nome="Martins" nota={9} />
      <br />

      <DobroTriplo numero={10} />
      <DobroTriplo numero="aafaffa" />
      <br />

      <DescontoProduto valor={100} desconto={10} />
      <DescontoProduto valor="aaa" desconto={10} />
      <br />

      <CartaoUsuario
        nome="aaaaa"
        idade={676767676776}
        email="email@email.com"
      />
      <CartaoUsuario
        nome={1}
        idade={676767676776}
        email="email@email.com"
      />
      <br />

      <PerfilCompleto
      nome ={pessoaUm.dados.nome}
      idade ={pessoaUm.dados.idade}
      numero={pessoaUm.endereco.numero}
      rua={pessoaUm.endereco.rua}
      bairro={pessoaUm.endereco.bairro}
      cidade={pessoaUm.endereco.cidade}
      estado={pessoaUm.endereco.estado}
      principal={pessoaUm.habilidades.principal}
      outra={pessoaUm.habilidades.outra}/>
      <br />
      
      <CardProfessor
      nome = {professorUm.nome}
      materia = {professorUm.materia}
      ativo={professorUm.ativo}/>
      <CardProfessor
      nome = {professorDois.nome}
      materia = {professorDois.materia}
      ativo={professorDois.ativo}/>
      <CardProfessor
      nome = {professorDois.nome}
      materia = {professorDois.materia}
      ativo={"lalalalal"}/>
      <br />

      <EnderecoFormatado
      numero="123"
      rua="exeplo rua"
      bairro="exemplo bairro"
      cidade="exemplo cidade"
      estado="EE"
      />
      <EnderecoFormatado
      numero="123"
      rua="exeplo rua"
      bairro="exemplo bairro"
      cidade="exemplo cidade"
      estado={1}
      />
      <br />

      <Tabuada numero={7}/>
      <br />

      <ContadorCaracteres palavra="bananada"/>
      <br />

      <VerificadorSenha senha="123"/>
      <CalculadoraIMC
      altura={150}
      peso={100}/>

      <ResumoAluno
      nome="Ana"
      notas = {[10, 9 ,8]}/>

      <PainelDeEstatisticas
      dados={[1,2,3,4,5]}/>
    </>
  );
}
