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
        <span>Extração líquido-líquido</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Extração líquido-líquido</h1>
        <p class="intro__lead">
          Transferir um soluto de uma fase para outra usando um solvente imiscível: coeficiente de
          partição, escolha do solvente, diagrama triangular, contato simples e em contracorrente, e
          os equipamentos — do funil de separação aos extratores centrífugos.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula — Extração L-L</span>
          <span class="intro__chip">6 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#k">Coeficiente de partição</a>
        <a href="#quando">Quando usar</a>
        <a href="#variaveis">Variáveis</a>
        <a href="#equilibrio">Diagrama e estágios</a>
        <a href="#equipamentos">Equipamentos</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é extração líquido-líquido</h2>
            </div>
          </header>
          <p>
            É uma operação de <strong>transferência de massa de uma fase para outra</strong>, feita
            pela adição de um <strong>solvente imiscível</strong> à solução do soluto, no qual o
            soluto é <strong>mais solúvel</strong> do que na fase original.
          </p>
          <p>
            <strong>Princípio:</strong> diferença de solubilidade em líquidos imiscíveis.
            <strong>Objetivo:</strong> isolar ou concentrar um constituinte de interesse, ou
            separá-lo de espécies que interferem em sua purificação durante o processo industrial.
          </p>
          <ol class="steps">
            <li>Contato entre as fases.</li>
            <li>Separação das fases.</li>
            <li>Recuperação do solvente.</li>
          </ol>

          <h3>Aplicações</h3>
          <ul class="key-points">
            <li>Extração do fármaco bruto.</li>
            <li>
              Recuperação de antibióticos de caldos de fermentação — penicilina com n-butanol.
            </li>
            <li>Recuperação de fármacos produzidos biotecnologicamente.</li>
            <li>Distribuição de óleo flavorizante entre as fases oleosa e aquosa das emulsões.</li>
          </ul>
          <p class="card-note">
            No caso ideal, o soluto é o <strong>único componente transferido</strong>: a mistura
            inicial vira <strong>refinado</strong> à medida que perde soluto, e a fase solvente vira
            <strong>extrato</strong> à medida que o recebe. Na prática todos os componentes são
            solúveis em algum grau; a separação só é viável quando as solubilidades são
            suficientemente diferentes.
          </p>
        </article>

        <article id="k" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">A grandeza que decide</p>
              <h2>Coeficiente de partição (K)</h2>
            </div>
          </header>
          <div class="formula">
            <span class="formula__label">K = C<sub>s</sub> / C<sub>i</sub></span>
          </div>
          <p class="factor__example">
            C<sub>i</sub> = concentração da substância dissolvida na fase inferior (por exemplo,
            caldo de fermentação); C<sub>s</sub> = concentração na fase superior (por exemplo,
            n-butanol).
          </p>
          <p>
            A substância se distribui pelos dois solventes de modo que a
            <strong>relação das concentrações é constante</strong> e
            <strong>independente da quantidade de sólido</strong> em contato com os líquidos. Com K
            estima-se quanto material será extraído e quantos estágios serão necessários.
          </p>
        </article>

        <article id="quando" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Indicação</p>
              <h2>Quando a extração é a escolha</h2>
            </div>
          </header>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Situações típicas</h3>
              <ul class="comparison-list">
                <li>Componentes não voláteis.</li>
                <li>Componentes com baixa volatilidade relativa.</li>
                <li>Componentes degradáveis a altas temperaturas.</li>
                <li>Componente desejado em pequena proporção.</li>
                <li>Cristalização fracionada inviável por economia.</li>
                <li>Componentes que formam azeótropos.</li>
                <li>Componentes com pontos de ebulição próximos.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>O solvente ideal</h3>
              <ul class="comparison-list">
                <li>Alta seletividade e estabilidade.</li>
                <li>Boa capacidade de recuperação.</li>
                <li>Baixa viscosidade e baixo custo.</li>
                <li>Densidade diferente da mistura inicial.</li>
              </ul>
            </section>
          </div>
        </article>

        <article id="variaveis" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Controle do processo</p>
              <h2>Variáveis importantes</h2>
            </div>
          </header>
          <ul class="key-points">
            <li>
              <strong>Vazão de solvente:</strong> vazões baixas concentram o extrato e
              <em>aumentam</em> o número de estágios para uma mesma concentração de refinado; vazões
              altas elevam o custo de operação e afetam a pureza do extrato e do refinado.
            </li>
            <li>
              <strong>Temperatura e pressão:</strong> influenciam o grau de solubilidade do material
              em cada fase e a difusão no interior das fases — ou seja, afetam as relações de
              equilíbrio.
            </li>
            <li>
              <strong>Superfície de contato entre as fases:</strong> envolve o movimento do soluto
              de uma fase para a outra.
            </li>
            <li><strong>Custo da unidade de recuperação de solvente.</strong></li>
            <li>
              <strong>Número de estágios:</strong> função da pureza do extrato requerida, das
              condições de temperatura e pressão, das relações de equilíbrio, da recuperação
              desejada e da relação solvente/mistura inicial.
            </li>
          </ul>
        </article>

        <article id="equilibrio" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Representação gráfica</p>
              <h2>Relações de equilíbrio e número de estágios</h2>
            </div>
          </header>
          <p>
            O equilíbrio pode ser representado pelo <strong>triângulo equilátero</strong> (ou por
            triângulos retângulos). Cada vértice representa um componente puro; misturas de dois
            componentes caem nas laterais; misturas dos três caem no interior, lidas em
            <strong>frações de massa</strong>.
          </p>
          <ul class="key-points">
            <li>
              <strong>Linha binodal:</strong> separa a região monofásica (acima) da bifásica
              (abaixo).
            </li>
            <li>
              <strong>Ponto crítico F:</strong> divide a binodal em dois trechos — de um lado os
              extratos (V, ricos em solvente), do outro os refinados (L, pobres em solvente).
            </li>
            <li>
              <strong>Linhas de ligação:</strong> ligam as composições das fases em equilíbrio.
            </li>
            <li>
              <strong>D</strong> é V sem o solvente S; <strong>L</strong> é L′ sem o solvente S;
              <strong>M</strong> é a mistura que se divide em extrato e refinado.
            </li>
            <li>
              Regra da alavanca: no ponto M, <strong>FM/MS = S/F</strong> — quanto maior a
              quantidade de solvente, mais M se desloca para o vértice do solvente.
            </li>
          </ul>

          <h3>Contato simples</h3>
          <p>
            F é colocada em contato com S e obtêm-se V<sub>1</sub> (extrato) e L<sub>1</sub>
            (refinado). Em um segundo estágio, L<sub>1</sub> é colocado em contato com nova porção
            de solvente e obtêm-se L<sub>2</sub> e V<sub>2</sub> — repetindo, reduz-se cada vez mais
            o soluto no refinado.
          </p>

          <h3>Modos de operação</h3>
          <ul class="key-points">
            <li>Contato simples.</li>
            <li>Múltiplos contatos simples.</li>
            <li>Múltiplos contatos em contracorrente.</li>
            <li>Múltiplos contatos com refluxo de extrato.</li>
            <li>Múltiplos contatos com alimentação lateral.</li>
          </ul>
        </article>

        <article id="equipamentos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Prática industrial</p>
              <h2>Equipamentos para extração L-L</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Os quatro grandes grupos de equipamentos.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Equipamento</th>
                  <th scope="col">Características</th>
                  <th scope="col">Quando se usa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Misturador-decantador</th>
                  <td>
                    Série de tanques (estáticos ou agitados mecanicamente) separados por unidades de
                    decantação. Em batelada podem ser apenas reservatórios onde alimentação e
                    solvente são misturados e depois separados; a operação pode ser repetida com
                    solvente novo.
                  </td>
                  <td>
                    Indústria metalúrgica e extração reativa, com elevados tempos de contato e de
                    mistura.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Coluna de pratos</th>
                  <td>Coluna estática cujos internos criam turbulência e formam as gotas.</td>
                  <td>Quando o número de andares requerido é elevado.</td>
                </tr>
                <tr>
                  <th scope="row">Coluna recheada / spray</th>
                  <td>Colunas estáticas: pratos, enchimento ou spray.</td>
                  <td>Idem; dependem dos internals e exigem vazão mínima da fase dispersa.</td>
                </tr>
                <tr>
                  <th scope="row">Extrator centrífugo</th>
                  <td>
                    Usa a força centrífuga para facilitar tanto a mistura quanto a separação das
                    fases (a transferência de massa aumenta). Tempo de residência baixo e cerca de
                    um andar teórico.
                  </td>
                  <td>Muito usado na indústria farmacêutica.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Colunas estáticas × agitadas</h3>
          <ul class="key-points">
            <li>
              <strong>Estáticas:</strong> pratos, enchimento e spray — dependem dos internos para
              criar turbulência, formar gotas e promover transferência de massa; existe um
              <em>valor mínimo</em> para a vazão da fase dispersa.
            </li>
            <li>
              <strong>Agitadas:</strong> discos rotativos e pulsantes — permitem maior
              flexibilidade.
            </li>
            <li>As colunas de extração são sempre em <strong>contracorrente</strong>.</li>
            <li>
              Notação de entradas e saídas: <strong>HLI</strong> (entrada de líquido pesado),
              <strong>LLI</strong> (entrada de líquido leve), <strong>LLO</strong> (saída de líquido
              leve) e <strong>HLO</strong> (saída de líquido pesado).
            </li>
          </ul>
          <p class="card-note">
            <strong>Critério prático:</strong> poucos estágios e necessidade de robustez → colunas
            de pratos ou recheio; muitos estágios e produto sensível → colunas agitadas; tempo de
            residência curto e produto de alto valor → extrator centrífugo.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>Princípio: diferença de solubilidade em líquidos imiscíveis.</li>
            <li>Etapas: contato, separação das fases, recuperação do solvente.</li>
            <li>
              K = C<sub>s</sub>/C<sub>i</sub>, constante e independente da quantidade de sólido.
            </li>
            <li>Extrato = fase rica em solvente (V); refinado = fase pobre (L).</li>
            <li>Regra da alavanca: FM/MS = S/F.</li>
            <li>Colunas de extração são sempre em contracorrente.</li>
            <li>
              Extrator centrífugo: ~1 andar teórico, tempo de residência baixo, uso farmacêutico.
            </li>
          </ul>
          <p class="study-note__source">
            Base: aula “Extração Líquido-Líquido” (Operações Unitárias, Profa. Dra. Joelise
            Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/adsorcao">
            <span>Anterior</span>
            ← Adsorção
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/secagem">
            <span>Próximo</span>
            Secagem e liofilização →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
