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
        <span>Sólidos particulados</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Sólidos particulados</h1>
        <p class="intro__lead">
          Granulometria, esfericidade, densidades, porosidade e análise granulométrica: as
          propriedades que sustentam a redução de tamanho, a fluidização, o transporte pneumático, a
          sedimentação e a filtração.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 4 — Sólidos particulados</span>
          <span class="intro__chip">7 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#propriedades">Propriedades</a>
        <a href="#forma">Forma e d<sub>eq</sub></a>
        <a href="#densidades">Densidades</a>
        <a href="#tamanho">Medir o tamanho</a>
        <a href="#tamisacao">Tamisação</a>
        <a href="#equipamentos">Equipamentos</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é um sólido particulado</h2>
            </div>
          </header>
          <p>
            Sólido particulado é o material composto de uma
            <strong>mistura de sólidos de tamanho reduzido</strong> (partículas). O tamanho pequeno
            pode ser uma característica natural do material ou resultado de um
            <strong>processo prévio de fragmentação</strong>.
          </p>
          <p>
            Conhecer as propriedades dos sólidos particulados é fundamental para estudar muitas
            operações unitárias:
          </p>
          <ul class="key-points">
            <li>Redução de tamanho (cominuição).</li>
            <li>Fluidização — reatores de leito fluidizado.</li>
            <li>Transporte pneumático.</li>
            <li>Centrifugação.</li>
            <li>Decantação e sedimentação.</li>
            <li>Filtração.</li>
          </ul>

          <h3>Cinco tipos, pelo tamanho</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Distinção pelo tamanho das partículas.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col" class="num">Faixa de tamanho</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Pós</th>
                  <td class="num">1 μm a 0,5 mm</td>
                </tr>
                <tr>
                  <th scope="row">Sólidos granulares</th>
                  <td class="num">0,5 a 10 mm</td>
                </tr>
                <tr>
                  <th scope="row">Blocos pequenos</th>
                  <td class="num">1 a 5 cm</td>
                </tr>
                <tr>
                  <th scope="row">Blocos médios</th>
                  <td class="num">5 a 15 cm</td>
                </tr>
                <tr>
                  <th scope="row">Blocos grandes</th>
                  <td class="num">&gt; 15 cm</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="propriedades" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Partícula × leito</p>
              <h2>Propriedades que importam</h2>
            </div>
          </header>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Dependem da natureza das partículas</h3>
              <ul class="comparison-list">
                <li>Tamanho.</li>
                <li>Forma.</li>
                <li>Dureza.</li>
                <li>Densidade.</li>
                <li>Calor específico.</li>
                <li>Condutividade.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Dependem do sistema (leito poroso)</h3>
              <ul class="comparison-list">
                <li>Densidade aparente.</li>
                <li>Área específica.</li>
                <li>Porosidade.</li>
                <li>
                  Aqui a propriedade é característica do
                  <strong>conjunto de partículas</strong> (leito), não mais do sólido isolado.
                </li>
              </ul>
            </section>
          </div>

          <h3>Forma e composição</h3>
          <p>
            A forma e a composição das partículas são determinadas pelo sistema cristalino dos
            sólidos naturais e, nos produtos industriais, pelo processo de fabricação. A forma é uma
            variável importante e afeta massa específica, dureza, fragilidade, aspereza e
            porosidade.
          </p>
          <ul class="key-points">
            <li>
              <strong>Dureza:</strong> nos plásticos e metais é a resistência ao corte; nos
              minerais, a resistência a serem riscados por outros minerais —
              <strong>escala de Mohr</strong>, de 1 a 10.
            </li>
            <li>
              <strong>Fragilidade:</strong> medida pela facilidade à fratura por torção ou impacto.
              Muitas vezes não tem relação com a dureza — plásticos podem ser moles e não frágeis.
            </li>
            <li>
              <strong>Aspereza:</strong> determina a maior ou menor dificuldade de escorregamento
              das partículas.
            </li>
            <li>
              <strong>Porosidade (ε):</strong> proporção de espaços vazios — volume de vazios
              (poros) dividido pelo volume total da amostra (partícula + poros).
            </li>
          </ul>
        </article>

        <article id="forma" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Descrever o que não é esfera</p>
              <h2>Esfericidade e diâmetro equivalente</h2>
            </div>
          </header>
          <p>
            A forma de uma partícula pode ser expressa pela <strong>esfericidade (φ)</strong>, que
            mede o afastamento da forma esférica:
          </p>
          <div class="formula">
            <span class="formula__label">
              φ = superfície da esfera de volume igual / superfície externa real da partícula
            </span>
          </div>
          <ul class="key-points">
            <li>φ = 1 para partícula esférica.</li>
            <li>φ &lt; 1 para qualquer outra forma.</li>
            <li>
              A medida depende da forma: esfera → diâmetro ou raio; cubo → comprimento da aresta;
              cilindro → diâmetro da base e altura.
            </li>
          </ul>
          <p>
            Para partículas irregulares usa-se o
            <strong>diâmetro equivalente (d<sub>eq</sub>)</strong>: o diâmetro da esfera de
            <strong>mesmo volume</strong> da partícula. Com φ e d<sub>eq</sub>
            calcula-se a superfície específica — grandeza que aparece diretamente na perda de carga
            de leitos porosos e de tortas de filtração.
          </p>
          <p class="card-note">
            <strong>Classificação por massa específica:</strong> leves (&lt; 500 kg/m³),
            intermediários (550 a 1100 kg/m³), médios (1000 a 2000 kg/m³) e muito pesados (&gt; 2000
            kg/m³).
          </p>
        </article>

        <article id="densidades" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Três massas específicas</p>
              <h2>Densidade real, aparente e do leito</h2>
            </div>
          </header>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Definições de densidade em sistemas particulados.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Grandeza</th>
                  <th scope="col">Definição</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Densidade real (ρ<sub>s</sub>)</th>
                  <td>massa / volume <strong>sem</strong> o volume de vazios.</td>
                </tr>
                <tr>
                  <th scope="row">Densidade aparente da partícula (ρ<sub>esf</sub>)</th>
                  <td>massa / volume total (sólido + vazios).</td>
                </tr>
                <tr>
                  <th scope="row">Densidade aparente do leito</th>
                  <td>
                    Massa total do leito poroso dividida pelo volume total do leito poroso; pode ser
                    calculada por balanço de massa a partir das densidades do sólido e do fluido —
                    muitas vezes o ar.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">
            A porosidade conecta as três: ε = volume de vazios / volume total. Quanto mais compacto
            o leito, menor ε e maior a densidade aparente do leito.
          </p>
        </article>

        <article id="tamanho" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Metodologia</p>
              <h2>Determinar o tamanho de partícula</h2>
            </div>
          </header>
          <p>Para sistemas homogêneos, os métodos são:</p>
          <ul class="key-points">
            <li><strong>Microscópio:</strong> observação direta e medição da dimensão aparente.</li>
            <li>
              <strong>Peneiramento:</strong> passar por malhas progressivamente menores até que a
              maior porção fique retida; o tamanho corresponde ao da peneira ou à média entre
              peneiras.
            </li>
            <li>
              <strong>Decantação:</strong> o material é posto em suspensão que se deixa em repouso;
              a partir das frações de massa separadas calcula-se o tamanho.
            </li>
            <li>
              <strong>Elutriação:</strong> mesmo princípio, mas com a suspensão mantida em
              escoamento ascendente; variando a velocidade descobre-se o valor necessário para
              evitar a decantação.
            </li>
            <li>
              <strong>Centrifugação:</strong> substitui a gravidade por força centrífuga muito
              maior, útil para partículas muito pequenas, de decantação natural muito lenta.
            </li>
          </ul>
          <p>
            Para materiais <strong>heterogêneos</strong>, o material teria de ser separado em
            frações uniformes por decantação, elutriação ou centrifugação. O meio mais prático,
            porém, é a <strong>tamisagem</strong> — a análise granulométrica, aplicável a partículas
            entre <strong>7 cm e 40 μm</strong>.
          </p>

          <h3>Diâmetros médios</h3>
          <ul class="key-points">
            <li>
              Diâmetro da partícula cujo <strong>volume</strong> é igual ao volume médio de todas as
              partículas.
            </li>
            <li>
              Diâmetro da partícula cuja <strong>área superficial</strong> é igual à média das áreas
              superficiais.
            </li>
            <li>
              <strong>Diâmetro de Sauter:</strong> diâmetro da partícula cuja relação
              superfície/volume é a mesma de todas as partículas — bastante usado em cálculos de
              projeto de sistemas particulados.
            </li>
          </ul>
        </article>

        <article id="tamisacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">A técnica mais usada</p>
              <h2>Tamisagem e análise granulométrica</h2>
            </div>
          </header>
          <p>
            A <strong>tamisação (peneiramento)</strong> separa uma mistura de sólidos granulados de
            diversos tamanhos em duas ou mais porções, cada uma mais uniforme que a original. É uma
            operação mecânica de separação através de uma superfície perfurada, cujo objetivo é
            separar o material alimentado em <strong>finos e grossos</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Vocabulário da granulometria.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Termo</th>
                  <th scope="col">Significado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Granulometria</th>
                  <td>
                    Termo empregado para caracterizar o tamanho das partículas de um material.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Classificação granulométrica</th>
                  <td>Classificação das partículas de acordo com seus diâmetros.</td>
                </tr>
                <tr>
                  <th scope="row">Análise granulométrica</th>
                  <td>
                    Sequência de procedimentos de ensaio normatizados que determinam a distribuição
                    granulométrica de uma amostra.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Mesh</th>
                  <td>
                    Número de aberturas por polegada linear; o número do tamis é igual ao número de
                    mesh. As aberturas são quadradas.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Uma peneira × várias peneiras</h3>
          <ul class="key-points">
            <li>
              <strong>Uma peneira:</strong> separa apenas duas frações ditas
              <em>não classificadas</em>, porque só uma das medidas extremas de cada fração é
              conhecida.
            </li>
            <li>
              <strong>Várias peneiras:</strong> produzem frações <em>classificadas</em>, cada uma
              satisfazendo especificações de tamanho máximo e mínimo.
            </li>
          </ul>

          <h3>Série Tyler</h3>
          <ul class="key-points">
            <li>
              Constituída de quatorze peneiras, com base em uma peneira de
              <strong>200 mesh</strong>, de fios com 0,053 mm de espessura, o que dá abertura livre
              de <strong>0,074 mm</strong>.
            </li>
            <li>As demais: 150, 100, 65, 48, 35, 28, 20, 14, 10, 8, 6, 4 e 3 mesh.</li>
            <li>
              Ao passar para a peneira imediatamente superior, a
              <strong>área da abertura dobra</strong>.
            </li>
            <li>
              A operação pode ser a <strong>seco</strong> (no máximo 5% de umidade) ou a
              <strong>úmido</strong> (acima de 5%, ou quando a água é adicionada para elevar o
              rendimento).
            </li>
            <li>Não pode haver reação entre o tamis e o produto a tamisar.</li>
          </ul>

          <h3>Execução e resultados</h3>
          <ol class="steps">
            <li>Colocar a amostra sobre a peneira mais grossa.</li>
            <li>Agitar o conjunto em ensaio padronizado, na ordem decrescente de abertura.</li>
            <li>
              Recolher, no recipiente sob a última peneira, a fração mais fina que passa por todas.
            </li>
            <li>Pesar as quantidades retidas em cada peneira e na panela.</li>
          </ol>
          <p class="equation">x<sub>i</sub> = m<sub>i</sub> / M</p>
          <p class="factor__example">
            x<sub>i</sub> = fração de cada tamanho; m<sub>i</sub> = massa retida na peneira i; M =
            massa total da amostra.
          </p>
          <ul class="key-points">
            <li>
              A fração pode ser caracterizada como a que passou pela peneira i−1 e ficou retida na
              peneira i — por exemplo <strong>−14+20</strong> (ou 14/20).
            </li>
            <li>Ou pelo diâmetro médio aritmético entre as aberturas das peneiras i e i−1.</li>
            <li>
              Os resultados são apresentados em tabelas e em gráficos: histograma e curvas de
              <strong>frequência</strong> e <strong>cumulativa</strong> (a cumulativa é representada
              por duas curvas).
            </li>
            <li>
              Da análise diferencial também se calcula o <strong>número de partículas</strong> em
              cada fração — considerando o volume da partícula a·D<sub>p</sub>³ — e o total da
              mistura.
            </li>
          </ul>
        </article>

        <article id="equipamentos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">Peneiramento industrial</p>
              <h2>Tipos de equipamentos</h2>
            </div>
          </header>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Os três tipos de superfície de peneiramento.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Constituição</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Grelhas</th>
                  <td>
                    Barras metálicas dispostas paralelamente, com espaçamento regular entre si.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Crivos</th>
                  <td>
                    Chapas metálicas planas ou curvas, perfuradas por furos de várias formas e
                    dimensões.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Telas</th>
                  <td>
                    Fios metálicos trançados em duas direções ortogonais, deixando malhas quadradas
                    ou retangulares.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Classificação pelo movimento</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Fixas</h3>
              <p>
                A única força atuante é a gravidade, por isso têm superfície inclinada. Nas grelhas
                fixas, as barras são inclinadas de 35° a 45° na direção do fluxo; a eficiência é
                baixa (<strong>cerca de 60%</strong>), porque sem movimento não há estratificação.
              </p>
              <p>
                As peneiras fixas <strong>DSM</strong> (Dutch State Mines) têm base curva de fios
                paralelos a 90° da alimentação e servem para desaguamento e separação precisa de
                partículas finas.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Móveis</h3>
              <p>
                <strong>Grelhas vibratórias:</strong> como as fixas, mas com superfície sujeita a
                vibração; usadas antes da britagem primária.
              </p>
              <p>
                <strong>Peneiras rotativas (trommel):</strong> superfície cilíndrica ou levemente
                cônica girando em torno do eixo longitudinal, com inclinação de 4° a 10°; operam a
                úmido ou a seco; simples, baratas e duráveis.
              </p>
              <p>
                <strong>Peneiras vibratórias:</strong> impulsos rápidos de pequena amplitude (1,5 a
                25 mm) e alta frequência (600 a 3600 movimentos por minuto), com movimento retilíneo
                (horizontais) ou circular/elíptico (inclinadas).
              </p>
            </section>
          </div>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Pós 1 μm–0,5 mm; granulares 0,5–10 mm; blocos pequenos 1–5 cm; médios 5–15 cm; grandes
              &gt; 15 cm.
            </li>
            <li>φ = superfície da esfera de igual volume ÷ superfície real; φ ≤ 1.</li>
            <li>d<sub>eq</sub> = diâmetro da esfera de mesmo volume da partícula.</li>
            <li>
              ρ<sub>s</sub> sem vazios; ρ aparente com sólido + vazios; leito = massa total/volume
              total.
            </li>
            <li>Mesh = aberturas por polegada; nº do tamis = nº de mesh.</li>
            <li>
              Tyler: base 200 mesh, fio 0,053 mm, abertura 0,074 mm; área dobra ao subir uma
              peneira.
            </li>
            <li>Análise granulométrica de 7 cm a 40 μm; x<sub>i</sub> = m<sub>i</sub>/M.</li>
            <li>
              Grelhas fixas: eficiência ~60%; trommel 4°–10°; vibratórias 600–3600 movimentos/min.
            </li>
          </ul>
          <p class="study-note__source">
            Base: aula “Sólidos Particulados” (Operações Unitárias II, Profa. Dra. Joelise Angelotti
            — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/fluidos">
            <span>Anterior</span>
            ← Propriedades dos fluidos
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/cominuicao">
            <span>Próximo</span>
            Fragmentação de sólidos →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
