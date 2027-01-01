import { Link } from 'react-router';

export default function QuantoTempoLeva() {
  return (
    <>
      <p>
        Um sistema pequeno, que resolve um processo só, costuma levar de um a dois meses. Um sistema com vários setores
        envolvidos leva de três a cinco meses. Projetos maiores passam de seis meses, mas podem ser entregues em partes,
        com a primeira em uso bem antes do fim.
      </p>
      <p>
        São faixas de referência para você se planejar. O prazo de verdade só aparece depois que alguém entende o seu
        processo, e é por isso que convém desconfiar de quem promete uma data na primeira mensagem.
      </p>

      <h2>O que acontece em cada etapa</h2>
      <div className="tabela" tabIndex={0} role="region" aria-label="Etapas e prazos de referência">
        <table>
          <thead>
            <tr>
              <th scope="col">Etapa</th>
              <th scope="col">Sistema pequeno</th>
              <th scope="col">O que é feito</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Diagnóstico</td>
              <td>1 semana</td>
              <td>Conversa com quem executa a rotina e desenho do processo</td>
            </tr>
            <tr>
              <td>Definição das telas</td>
              <td>1 semana</td>
              <td>Você vê como vai ficar antes de ser construído</td>
            </tr>
            <tr>
              <td>Desenvolvimento</td>
              <td>2 a 4 semanas</td>
              <td>Construção em partes, com testes da sua equipe</td>
            </tr>
            <tr>
              <td>Implantação</td>
              <td>1 a 2 semanas</td>
              <td>Carga dos dados, treinamento e ajustes do início</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>O que aumenta o prazo</h2>
      <ul>
        <li>
          <strong>Integração com outros sistemas.</strong> Depende de o outro lado oferecer acesso aos dados e responder
          às dúvidas. É a parte mais difícil de prever.
        </li>
        <li>
          <strong>Dados antigos bagunçados.</strong> Trazer dez anos de cadastros repetidos leva mais tempo do que
          construir a tela que vai mostrá-los.
        </li>
        <li>
          <strong>Muitas regras de exceção.</strong> Cada “só que, nesse caso, a gente faz diferente” precisa ser
          entendido, construído e testado.
        </li>
        <li>
          <strong>Muita gente para aprovar.</strong> Se cada decisão espera a reunião do mês seguinte, o projeto espera
          junto.
        </li>
      </ul>

      <h2>O que a sua equipe pode fazer para não atrasar</h2>
      <p>Boa parte do atraso nasce do lado de quem contrata, e dá para evitar:</p>
      <ol>
        <li>
          <strong>Escolha uma pessoa para decidir.</strong> Ela ouve os setores, mas a palavra final é dela.
        </li>
        <li>
          <strong>Separe exemplos reais.</strong> Planilhas, formulários e relatórios em uso explicam mais do que uma
          descrição longa.
        </li>
        <li>
          <strong>Reserve tempo para testar.</strong> Uma ou duas horas por semana de quem vai usar o sistema evitam
          refazer o trabalho no final.
        </li>
        <li>
          <strong>Divida os pedidos em duas listas.</strong> Uma com o que precisa existir no primeiro dia, outra com o
          que pode vir depois.
        </li>
      </ol>

      <h2>Por que entregar em partes</h2>
      <p>
        Imagine uma distribuidora que precisa de pedidos, estoque e financeiro. Dá para esperar cinco meses e receber tudo
        de uma vez ou começar a usar os pedidos no segundo mês, enquanto o estoque é construído. No segundo caso, a
        equipe aprende aos poucos e os erros de entendimento aparecem cedo, quando ainda são fáceis de corrigir.
      </p>

      <h2>O que perguntar antes de contratar</h2>
      <ul>
        <li>Qual parte fica pronta primeiro, e quando eu consigo usar?</li>
        <li>O que está incluído nesse prazo e o que ficou de fora?</li>
        <li>O que acontece com o prazo se eu pedir uma mudança no meio?</li>
        <li>Quem cuida dos meus dados antigos?</li>
        <li>Como funciona o suporte depois da entrega?</li>
      </ul>
      <p>
        Peça as respostas por escrito. Se quiser ver como organizamos essas etapas, conheça as nossas{' '}
        <Link to="/solucoes">soluções</Link>. E, se ainda estiver em dúvida se precisa mesmo de um sistema, leia antes{' '}
        <Link to="/blog/planilha-ou-sistema">como saber a hora de trocar a planilha</Link>.
      </p>
    </>
  );
}
