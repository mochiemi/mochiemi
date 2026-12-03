<template>
  <div class="resumins">
    <div class="page-shell">
      <nav class="breadcrumb" aria-label="Você está aqui">
        <router-link to="/resumins">Resumins</router-link>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>UNIFAL-MG</span>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <router-link to="/resumins/unifal/operacoes">Operações Unitárias</router-link>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>Destilação</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Destilação</h1>
        <p class="intro__lead">
          Separação por diferença de volatilidade: o esquema de uma coluna, o balanço de materiais,
          o conceito de prato teórico, a construção de McCabe-Thiele, a azeotropia e os tipos de
          destilação — da simples à extrativa e à arraste de vapor.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 12 — Destilação</span>
          <span class="intro__chip">7 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#principio">Princípio</a>
        <a href="#coluna">A coluna</a>
        <a href="#balanco">Balanço de materiais</a>
        <a href="#elv">Equilíbrio L-V</a>
        <a href="#estagio">Prato teórico</a>
        <a href="#mccabe">McCabe-Thiele</a>
        <a href="#tipos">Tipos de destilação</a>
      </nav>

      <div class="lesson">
        <article id="principio" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>Separação por diferença de volatilidade</h2>
            </div>
          </header>
          <p>
            O princípio da destilação é a <strong>diferença de volatilidade</strong> entre os
            componentes. As etapas da operação são: <strong>vaporização</strong>,
            <strong>condensação dos vapores</strong> e
            <strong>resfriamento do líquido remanescente</strong>.
          </p>
          <p>
            A ebulição uniforme — associada à destilação real — ocorre quando um vapor escapa de um
            líquido numa vazão constante, determinada pela razão de entrada de calor.
          </p>

          <h3>De onde vem a separação</h3>
          <ul class="key-points">
            <li>
              A operação nasce de uma característica geral do
              <strong>equilíbrio líquido-vapor (ELV)</strong>.
            </li>
            <li>
              Para um equilíbrio de <strong>dois componentes</strong> é comum haver diferença de
              composição entre as fases — a exceção são os <strong>azeótropos</strong>.
            </li>
            <li>
              O <strong>vapor é mais rico no componente mais volátil</strong>; o
              <strong>líquido</strong>, no componente menos volátil.
            </li>
            <li>Na destilação o vapor contém, no mínimo, <strong>dois componentes</strong>.</li>
          </ul>

          <h3>Aplicações farmacêuticas</h3>
          <ul class="key-points">
            <li>Destilação do fármaco bruto.</li>
            <li>Eliminação ou recuperação de solventes de extração.</li>
            <li>Obtenção de hidrolatos, alcoolatos e essências.</li>
            <li>Produção de água destilada.</li>
          </ul>
        </article>

        <article id="coluna" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Anatomia do equipamento</p>
              <h2>Esquema simplificado de uma coluna</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Correntes e energias de uma coluna de destilação.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Símbolo</th>
                  <th scope="col">Significado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">F</th>
                  <td>Alimentação.</td>
                </tr>
                <tr>
                  <th scope="row">D</th>
                  <td>Produto superior ou destilado.</td>
                </tr>
                <tr>
                  <th scope="row">L<sub>B</sub></th>
                  <td>Produto de base, possivelmente refugo.</td>
                </tr>
                <tr>
                  <th scope="row">V<sub>T</sub></th>
                  <td>Vapor superior.</td>
                </tr>
                <tr>
                  <th scope="row">L<sub>R</sub></th>
                  <td>Refluxo.</td>
                </tr>
                <tr>
                  <th scope="row">Q<sub>C</sub></th>
                  <td>Calor removido pelo condensador C.</td>
                </tr>
                <tr>
                  <th scope="row">Q<sub>R</sub></th>
                  <td>Calor fornecido para o calefator.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul class="key-points">
            <li>A parte superior da coluna é rica no componente <strong>mais volátil</strong>.</li>
            <li>
              Com pressão aproximadamente constante em toda a coluna, a temperatura é
              <strong>menor no topo</strong> — o componente mais volátil tem menor ponto de
              ebulição.
            </li>
            <li>
              Acima do ponto de alimentação está a seção <strong>enriquecedora</strong> ou
              <strong>retificadora</strong>; abaixo, a seção de <strong>exaustão</strong> ou
              separação.
            </li>
            <li>
              Na parte superior, o vapor ascendente é maior que a vazão de líquido descendente; na
              parte inferior ocorre o contrário.
            </li>
            <li>
              O líquido de alimentação normalmente não entra na base, mas em algum ponto
              intermediário.
            </li>
            <li>
              O fracionamento em larga escala é geralmente <strong>contínuo</strong>: líquido e
              calor entram continuamente e correntes de produto e resíduo são extraídas ao mesmo
              tempo.
            </li>
          </ul>
          <p class="card-note">
            O contato entre o vapor ascendente e o refluxo descendente é o coração do processo — é
            dele que nasce o conceito de estágio ideal.
          </p>
        </article>

        <article id="balanco" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Ponto de partida do cálculo</p>
              <h2>Balanço de materiais</h2>
            </div>
          </header>
          <p>
            São conhecidos a composição e a vazão do líquido de alimentação; é preciso especificar
            as composições das correntes de produto, além da <strong>pureza</strong> e da
            <strong>recuperação</strong> necessárias. Em geral, apenas um dos dois componentes tem
            valor de produto.
          </p>
          <p class="equation">F = D + L<sub>B</sub></p>
          <p class="equation">F · z = D · x<sub>D</sub> + L<sub>B</sub> · x<sub>B</sub></p>
          <p class="factor__example">
            F, D e L<sub>B</sub> em fluxos molares ou mássicos (kmol/s ou kg/s); z, x<sub>D</sub> e
            x<sub>B</sub> em frações molares ou mássicas. Convenção: <strong>x</strong> para
            líquido, <strong>y</strong> para vapor e <strong>z</strong> para ambos.
          </p>
          <p>
            As condições para a análise matemática da destilação são três:
            <strong>balanço de materiais</strong>,
            <strong>dados de equilíbrio líquido-vapor</strong> e
            <strong>conceito de estágio ideal</strong>.
          </p>
        </article>

        <article id="elv" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Sem equilíbrio não há projeto</p>
              <h2>Dados de equilíbrio líquido-vapor e azeotropia</h2>
            </div>
          </header>
          <p>
            Os dados de ELV vêm da regra de fases e são apresentados em diagramas — a T constante
            (ABCD) ou a P constante (ABEF). A suposição usual é de que a
            <strong>pressão é relativamente constante</strong> em toda a coluna, razoável para
            colunas que operam perto da pressão atmosférica; para colunas a poucos milímetros de
            mercúrio deve-se deixar tolerância para quedas de pressão.
          </p>

          <h3>Azeótropos</h3>
          <p>
            Uma mistura <strong>azeotrópica</strong> entra em ebulição
            <strong>sem mudança de composição</strong>: existe um ponto em que a composição da fase
            líquida é igual à da fase vapor. Destilando uma mistura azeotrópica é
            <strong>impossível</strong> obter produtos com pureza acima da composição azeotrópica. A
            palavra vem do grego e significa “aquele que não sofre mudança ao ferver”.
          </p>
          <ul class="key-points">
            <li>
              O comportamento azeotrópico decorre de interações não ideais — desvios da Lei de
              Raoult — entre moléculas de duas ou mais espécies.
            </li>
            <li>Os azeótropos de <strong>ponto de ebulição mínimo</strong> são os mais comuns.</li>
            <li>Exemplo clássico: etanol + água.</li>
          </ul>
        </article>

        <article id="estagio" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Dimensionamento</p>
              <h2>Estágio ideal e pratos reais</h2>
            </div>
          </header>
          <p>
            Um estágio ideal deve: aceitar as duas correntes que por ele passam,
            <strong>equilibrá-las perfeitamente</strong> e passar as duas novas correntes aos
            estágios adjacentes <strong>sem contaminação</strong> de uma pela outra. O efeito de uma
            sequência dessas unidades é concentrar um componente na fase gasosa e o outro na fase
            líquida.
          </p>
          <p class="equation">L<sub>n+1</sub> + V<sub>n−1</sub> = L<sub>n</sub> + V<sub>n</sub></p>
          <p>
            O <strong>número de pratos reais</strong> é obtido dividindo o número de
            <strong>pratos teóricos</strong> pela <strong>eficiência provável</strong> dos pratos
            propostos.
          </p>

          <h3>Razão de refluxo</h3>
          <ul class="key-points">
            <li>
              A razão de refluxo determina o número de pratos teóricos e pode ter qualquer valor
              entre um máximo e um mínimo definidos.
            </li>
            <li>
              No <strong>refluxo mínimo</strong>, a linha de operação superior tem inclinação mínima
              e intercepta a inferior na curva de equilíbrio: o número de pratos tende a
              <strong>infinito</strong>.
            </li>
            <li>
              No <strong>refluxo infinito</strong>, o número de pratos é mínimo — mas não há saída
              de produto.
            </li>
            <li>
              Esses limites servem de referência para determinar a razão de refluxo
              <strong>ótima</strong>.
            </li>
            <li>
              Os pratos tornam-se menos eficientes conforme a linha de operação se aproxima da curva
              de equilíbrio.
            </li>
          </ul>
        </article>

        <article id="mccabe" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Método gráfico</p>
              <h2>Construção de McCabe-Thiele</h2>
            </div>
          </header>
          <p>
            Baseia-se no <strong>diagrama y-x</strong>: é uma análise gráfica de problemas de
            destilação em termos de pratos teóricos, usada para os problemas mais simples.
          </p>

          <h3>Suposições simplificadoras</h3>
          <ul class="key-points">
            <li>
              O condensador total condensa todo o vapor sem resfriar o condensado abaixo do ponto de
              ebulição.
            </li>
            <li>O líquido de alimentação entra na coluna em seu ponto de ebulição.</li>
            <li>
              O calor é fornecido por uma serpentina de vapor inerte no calefator, sem contato com o
              vapor da coluna.
            </li>
            <li>L<sub>n</sub> é independente de n para os pratos acima da alimentação.</li>
            <li>O calor é fornecido somente na base da coluna.</li>
            <li>
              O calor necessário para vaporizar em um prato é fornecido pelo calor de condensação de
              um vapor nesse prato.
            </li>
            <li>
              A vazão de vapor ascendente é constante: para cada mol que condensa em um prato, um
              mol de outro vapor é liberado; a vazão molar de líquido também é constante.
            </li>
          </ul>

          <h3>As três linhas da construção</h3>
          <ul class="key-points">
            <li>Linha de operação superior (seção enriquecedora).</li>
            <li>Linha de operação inferior (seção de exaustão).</li>
            <li>Linha de alimentação.</li>
          </ul>
          <p>
            O comprimento horizontal de cada degrau tem significado: degrau longo indica que o
            líquido que sai do prato tem composição muito diferente do que chega; degrau curto
            indica diferença pequena — e, portanto, prato pouco eficiente.
          </p>

          <h3>Limitação e alternativa</h3>
          <p>
            Se as vazões molares não forem constantes no interior de cada parte da coluna, as linhas
            de operação ficam <strong>curvas</strong> e o método não serve. Nesse caso usa-se o
            <strong>diagrama de entalpia-composição</strong> e a construção
            <strong>Ponchon-Savarit</strong>, que permite balanços de entalpia precisos em cada
            estágio, pode ser construída com frações em massa e fornece informações sobre os fluxos
            relativos das correntes.
          </p>
        </article>

        <article id="tipos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">Variantes do processo</p>
              <h2>Tipos de destilação</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Tipos de destilação e suas aplicações.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Como funciona</th>
                  <th scope="col">Aplicação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Simples</th>
                  <td>
                    Vaporização e condensação em uma única etapa, sem coluna de fracionamento.
                  </td>
                  <td>Separação grosseira; componente de interesse mais volátil que a água.</td>
                </tr>
                <tr>
                  <th scope="row">Fracionada</th>
                  <td>
                    Entre o balão de destilação intercala-se uma coluna de fracionamento ou
                    retificação, aumentando a concentração do componente volátil.
                  </td>
                  <td>Líquidos miscíveis; destilação do petróleo.</td>
                </tr>
                <tr>
                  <th scope="row">Em corrente de vapor (arraste)</th>
                  <td>
                    A água é aquecida e o vapor é levado sob pressão ao material vegetal; o calor
                    abre as paredes celulares, o óleo evapora com a água e vai ao tubo de
                    resfriamento. As fases não se misturam e os óleos, mais leves, concentram-se
                    sobre a água.
                  </td>
                  <td>
                    Extração de aromas e essências — mais eficiente que maceração, extração por
                    solvente e prensagem; exige uma unidade geradora de vapor.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Azeotrópica</th>
                  <td>
                    Um terceiro componente modifica os equilíbrios vapor-líquido de modo útil; sua
                    volatilidade é comparável à dos componentes separados e ele aparece em ambas as
                    fases.
                  </td>
                  <td>
                    Quebrar azeótropos — o azeótropo etanol-água pode ser contornado com benzeno.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Extrativa</th>
                  <td>
                    Adiciona-se um agente sensivelmente <strong>não volátil</strong> nas condições
                    da coluna; sua presença na fase líquida modifica as volatilidades relativas e
                    desloca o azeótropo para outra composição.
                  </td>
                  <td>
                    Separar sistemas binários com azeotropia, sem adicionar um terceiro componente
                    volátil.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Com adição de sais</th>
                  <td>Uso de sais para alterar o equilíbrio líquido-vapor (efeito salting-out).</td>
                  <td>Variante de quebra de azeótropo.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">
            <strong>Destilação extrativa × azeotrópica:</strong> na extrativa o agente é não volátil
            e fica na fase líquida; na azeotrópica o agente é volátil e participa das duas fases.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Princípio: diferença de volatilidade; etapas: vaporização, condensação, resfriamento.
            </li>
            <li>
              Vapor mais rico no mais volátil; líquido no menos volátil; vapor com ≥ 2 componentes.
            </li>
            <li>
              Balanço: F = D + L<sub>B</sub> e F·z = D·x<sub>D</sub> + L<sub>B</sub>·x<sub>B</sub>.
            </li>
            <li>Seção enriquecedora acima da alimentação; exaustão abaixo; topo mais frio.</li>
            <li>
              Azeótropo → composição do líquido igual à do vapor; fracionamento simples não separa.
            </li>
            <li>Pratos reais = pratos teóricos ÷ eficiência.</li>
            <li>
              Refluxo mínimo → pratos infinitos; refluxo infinito → pratos mínimos, sem produto.
            </li>
            <li>McCabe-Thiele: diagrama y-x, três linhas, degraus = pratos teóricos.</li>
            <li>Ponchon-Savarit: entalpia-composição, para quando L e V não são constantes.</li>
          </ul>
          <p class="study-note__source">
            Base: aula “Destilação” (Operações Unitárias, Profa. Dra. Joelise Angelotti —
            UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/transferencia-massa">
            <span>Anterior</span>
            ← Transferência de massa
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/adsorcao">
            <span>Próximo</span>
            Adsorção →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
