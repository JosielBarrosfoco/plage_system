import { Link } from 'react-router';

export default function PlanilhaOuSistema() {
  return (
    <>
      <p>
        Quase toda empresa começa controlando tudo em planilha, e faz bem. É rápido de montar, todo mundo entende e dá
        para mudar na hora. O problema aparece depois, quando o negócio cresce e a planilha continua do mesmo tamanho.
      </p>
      <p>
        A troca vale a pena quando o tempo gasto para manter a planilha e corrigir erros passa a custar mais do que
        organizar o processo em um sistema. Abaixo estão os sinais de que isso já aconteceu.
      </p>

      <h2>Seis sinais de que a planilha ficou pequena</h2>
      <ol>
        <li>
          <strong>Existe mais de uma versão.</strong> Alguém pergunta qual é o arquivo certo, e a resposta depende de
          quem você consulta.
        </li>
        <li>
          <strong>A mesma informação é digitada duas ou três vezes.</strong> O pedido entra na planilha de vendas,
          depois na de estoque, depois na do financeiro.
        </li>
        <li>
          <strong>Só uma pessoa sabe mexer.</strong> Quando ela tira férias, o controle para ou alguém improvisa.
        </li>
        <li>
          <strong>Ninguém sabe quem mudou o quê.</strong> Um número apareceu diferente e não há como descobrir quando
          nem por quê.
        </li>
        <li>
          <strong>O relatório do mês demora dias.</strong> Você decide olhando para o mês passado, porque o atual ainda
          está sendo montado.
        </li>
        <li>
          <strong>Dados sensíveis circulam por e-mail e mensagem.</strong> Salários e cadastros de clientes vão parar em
          arquivos que qualquer pessoa pode copiar.
        </li>
      </ol>
      <p>
        Um desses sinais, sozinho, costuma se resolver com organização. Três ou mais ao mesmo tempo indicam que o limite
        está na ferramenta.
      </p>

      <h2>Quando a planilha ainda é a melhor escolha</h2>
      <p>Não troque só porque parece mais moderno. Fique com a planilha se:</p>
      <ul>
        <li>uma ou duas pessoas usam o controle;</li>
        <li>o processo ainda muda toda semana e você está testando como ele deve funcionar;</li>
        <li>é uma conta pontual, como simular um cenário ou comparar fornecedores;</li>
        <li>um erro ali não causa prejuízo nem atrasa o cliente.</li>
      </ul>
      <p>
        Nesse começo, a planilha ajuda até a preparar o sistema: as colunas que sobrevivem aos meses de uso mostram o que
        realmente precisa ser controlado.
      </p>

      <h2>Faça a conta com a sua própria rotina</h2>
      <p>
        Durante uma semana, peça para a equipe anotar o tempo gasto em três tarefas: copiar dados de um lugar para outro,
        conferir números e procurar informação. Multiplique por quatro e você terá uma ideia do mês.
      </p>
      <p>
        Por exemplo: se três pessoas gastam 40 minutos por dia nisso, são duas horas diárias. Em 22 dias úteis, 44 horas,
        mais do que uma semana inteira de trabalho de uma pessoa. É com esse número, e com o custo dos erros, que a troca
        deve ser comparada.
      </p>

      <h2>Sistema pronto ou sob medida?</h2>
      <p>
        Se o seu processo é parecido com o de qualquer outra empresa, como emitir nota ou controlar contas a pagar,
        procure primeiro um sistema pronto. Ele já existe e começa a funcionar logo.
      </p>
      <p>
        O sob medida faz sentido quando o seu jeito de trabalhar é justamente o diferencial, quando os sistemas que você
        já usa não conversam entre si ou quando a equipe precisa criar planilhas em volta do sistema pronto para
        conseguir trabalhar. Também dá para combinar os dois: manter o que funciona e{' '}
        <Link to="/solucoes">integrar o restante</Link>.
      </p>

      <h2>Como trocar sem parar a operação</h2>
      <ol>
        <li>
          <strong>Comece por um controle só.</strong> Escolha o que causa mais retrabalho, não o mais fácil.
        </li>
        <li>
          <strong>Limpe os dados antes.</strong> Cadastros repetidos e itens que não existem mais não devem ir para o
          sistema novo.
        </li>
        <li>
          <strong>Rode os dois juntos por um período curto.</strong> Compare os resultados e corrija as diferenças.
        </li>
        <li>
          <strong>Marque o dia de aposentar a planilha.</strong> Sem data, os dois controles continuam para sempre e o
          trabalho dobra.
        </li>
      </ol>
      <p>
        Se quiser comparar com a sua situação, veja os <Link to="/projetos">modelos de projetos</Link> que preparamos
        para problemas comuns, como estoque, financeiro e fluxo de caixa.
      </p>
    </>
  );
}
