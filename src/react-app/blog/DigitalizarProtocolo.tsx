import { Link } from 'react-router';

export default function DigitalizarProtocolo() {
  return (
    <>
      <p>
        O cidadão entrega um pedido no balcão, recebe um número e volta duas semanas depois para saber o andamento. O
        servidor liga para três setores até descobrir em qual mesa o processo parou. Digitalizar o protocolo serve para
        acabar com essa busca: cada pedido passa a ter um responsável, um prazo e um histórico que se consulta na hora.
      </p>
      <p>O caminho mais seguro é começar por um único tipo de processo, acertar e só então levar para os outros.</p>

      <h2>1. Escolha o primeiro processo</h2>
      <p>O melhor candidato tem três características:</p>
      <ul>
        <li>acontece com frequência, para a melhoria ser percebida;</li>
        <li>passa por poucos setores, para ser fácil de combinar;</li>
        <li>gera reclamação ou fila, para o resultado aparecer.</li>
      </ul>
      <p>
        Certidões, pedidos de manutenção e requerimentos de servidores costumam se encaixar. Deixe para depois os
        processos longos e com muitas exceções, como os de licenciamento.
      </p>

      <h2>2. Desenhe o caminho antes de colocar na tela</h2>
      <p>
        Reúna quem recebe, quem analisa e quem assina. Anote cada passo, quem é o responsável e quanto tempo leva hoje.
        Quase sempre aparece alguma etapa que existe só por costume, como uma cópia que ninguém consulta. Corte antes de
        digitalizar, ou o sistema vai apenas repetir a demora em outra tela.
      </p>

      <h2>3. Confira as regras</h2>
      <p>Três leis federais merecem uma conversa com a procuradoria do município:</p>
      <ul>
        <li>
          <strong>
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/Lei/L14129.htm" target="_blank" rel="noopener noreferrer">
              Lei do Governo Digital (14.129/2021)
            </a>
            .
          </strong>{' '}
          Traz as regras do processo administrativo eletrônico. Ela vale para o município que a adota por ato normativo
          próprio, então verifique se a sua cidade já tem esse decreto ou essa lei.
        </li>
        <li>
          <strong>
            <a href="https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/Lei/L14063.htm" target="_blank" rel="noopener noreferrer">
              Lei das Assinaturas Eletrônicas (14.063/2020)
            </a>
            .
          </strong>{' '}
          Separa as assinaturas em simples, avançada e qualificada. Cabe ao chefe de cada Poder definir, por ato próprio,
          o nível mínimo exigido em cada tipo de documento.
        </li>
        <li>
          <strong>Lei Geral de Proteção de Dados (13.709/2018).</strong> O protocolo guarda CPF, endereço e, às vezes,
          informações de saúde. Defina quem pode ver cada tipo de processo e registre os acessos.
        </li>
      </ul>

      <h2>4. Veja o que já existe antes de contratar</h2>
      <p>
        Alguns estados têm programas que levam um sistema público de processo eletrônico, o SEI, às prefeituras. É o caso
        de{' '}
        <a href="https://www.mg.gov.br/servico/aderir-sistema-sei-municipios" target="_blank" rel="noopener noreferrer">
          Minas Gerais
        </a>
        , da{' '}
        <a href="https://www.ba.gov.br/administracao/noticias/2026-07/8810/bahia-implanta-sei-em-madre-de-deus-e-sistema-chega-18-municipios-no-estado" target="_blank" rel="noopener noreferrer">
          Bahia
        </a>{' '}
        e de{' '}
        <a href="https://goias.gov.br/inovacao/e-goias-transformacao-digital-dos-municipios/" target="_blank" rel="noopener noreferrer">
          Goiás
        </a>
        . Consulte as condições de adesão com o governo do seu estado.
      </p>
      <p>
        A contratação de um sistema próprio ou de uma integração se justifica quando o programa disponível não cobre a
        sua necessidade: atendimento direto ao cidadão, ligação com o sistema tributário ou painéis para o gestor
        acompanhar prazos, por exemplo.
      </p>

      <h2>5. Prepare as pessoas</h2>
      <p>
        O sistema muda a rotina de quem está há anos no setor, e essa pessoa conhece detalhes que não estão em nenhum
        manual. Chame-a para testar desde o início. No treinamento, use processos reais da prefeitura. Nas primeiras
        semanas, deixe alguém disponível para tirar dúvidas.
      </p>
      <p>
        Mantenha também um ponto de atendimento para quem não usa internet. O servidor registra o pedido no sistema, e o
        cidadão recebe o número da mesma forma.
      </p>

      <h2>6. Meça e só então amplie</h2>
      <p>Compare três números antes e depois:</p>
      <ul>
        <li>tempo médio entre a entrada e a resposta;</li>
        <li>quantidade de processos fora do prazo;</li>
        <li>número de pessoas que voltam ao balcão só para saber o andamento.</li>
      </ul>
      <p>
        Com esse resultado em mãos, fica mais fácil convencer as outras secretarias e escolher o próximo processo. Veja
        também as nossas <Link to="/solucoes#setor-publico">soluções para o setor público</Link>.
      </p>
    </>
  );
}
