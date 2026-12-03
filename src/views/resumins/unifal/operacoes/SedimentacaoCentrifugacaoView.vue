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
        <span>Sedimentação e centrifugação</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Sedimentação e centrifugação</h1>
        <p class="intro__lead">
          Separações em que o sólido se move: gravidade na sedimentação, força centrífuga na
          centrifugação. Quando cada uma é indicada, quais zonas aparecem no decantador, como a
          coagulação e a floculação aceleram a queda e por que a centrífuga é o equipamento mais
          eficiente — e mais caro.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula — Sedimentação e Centrifugação</span>
          <span class="intro__chip">6 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#classificacao">Quem se move</a>
        <a href="#conceito">Sedimentação</a>
        <a href="#tipos">Tipos</a>
        <a href="#equipamentos">Equipamentos</a>
        <a href="#coagulacao">Coagulação</a>
        <a href="#centrifugacao">Centrifugação</a>
      </nav>

      <div class="lesson">
        <article id="classificacao" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A primeira pergunta</p>
              <h2>Quem se move: o sólido ou o líquido?</h2>
            </div>
          </header>
          <p>
            As separações sólido-fluido se classificam pelo
            <strong>movimento relativo das fases</strong>. A resposta define o equipamento e a força
            motriz.
          </p>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>O sólido se move</h3>
              <ul class="comparison-list">
                <li>
                  <strong>Sedimentação</strong> — as partículas são separadas do fluido pela ação da
                  força gravitacional, em ambiente sem agitação.
                </li>
                <li>
                  <strong>Centrifugação</strong> — as partículas são separadas pela ação da força
                  centrífuga.
                </li>
                <li><strong>Flotação</strong> — o sólido sobe.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>O líquido se move</h3>
              <ul class="comparison-list">
                <li>
                  <strong>Filtração</strong> — o filtro (meio poroso) bloqueia as partículas e
                  permite o fluxo do fluido, separando-as da mistura original. Força motriz:
                  diferença de pressão ou vácuo.
                </li>
                <li>
                  <strong>Centrífuga filtrante</strong> — a mesma lógica da filtração, com a força
                  centrífuga no lugar da gravidade.
                </li>
              </ul>
            </section>
          </div>
          <p class="card-note">
            <strong>Resumo das forças motrizes:</strong> sedimentação → gravidade; centrifugação →
            força centrífuga; filtração → diferença de pressão (vácuo).
          </p>
        </article>

        <article id="conceito" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Definição e aplicação</p>
              <h2>Sedimentação e decantação</h2>
            </div>
          </header>
          <p>
            <strong>Sedimentação</strong> e <strong>decantação</strong> são operações de separação
            de uma fase sólida em suspensão numa fase líquida pela ação da gravidade. Aplicações:
            remoção de sólidos valiosos de suspensões (como a separação de cristais de um
            licor-mãe), separação de líquidos clarificados, e decantação de lodos gerados em
            diversos processos — tratamento de efluentes e de água potável são os exemplos
            clássicos.
          </p>
          <p>
            É a operação indicada para <strong>grandes volumes</strong> de líquido e sólido de
            <strong>baixo custo</strong>, que não justificam técnicas mais sofisticadas, como
            filtros e centrífugas.
          </p>

          <h3>Os limites que separam decantação de sedimentação</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Classificação pelo teor de sólidos em volume.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Regime</th>
                  <th scope="col" class="num">Concentração volumétrica</th>
                  <th scope="col">O que acontece</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Decantação livre</th>
                  <td class="num">&lt; 0,2%</td>
                  <td>
                    A queda da partícula não é afetada pela proximidade da parede do recipiente nem
                    por outras partículas.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Decantação influenciada</th>
                  <td class="num">0,2% a 40%</td>
                  <td>As partículas já interferem umas nas outras.</td>
                </tr>
                <tr>
                  <th scope="row">Sedimentação</th>
                  <td class="num">&gt; 40%</td>
                  <td>
                    Separação de um lodo diluído ou suspensão pela gravidade, gerando um fluido
                    claro e um lodo de alto teor de sólidos.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Tratamento de água e esgoto</h3>
          <p>
            A sedimentação aparece na remoção de areia e outros materiais particulados no decantador
            primário, na remoção de flocos biológicos no decantador secundário e na remoção de
            flocos químicos quando se usa coagulação.
          </p>
          <ol class="steps">
            <li>Captação no manancial.</li>
            <li>Coagulação.</li>
            <li>Floculação.</li>
            <li>Sedimentação.</li>
            <li>Filtração.</li>
            <li>Desinfecção.</li>
            <li>Fluoretação e correção de pH.</li>
          </ol>
        </article>

        <article id="tipos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Comportamento das partículas</p>
              <h2>Tipos de sedimentação e zonas</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Os quatro tipos de sedimentação e onde ocorrem.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Comportamento</th>
                  <th scope="col">Onde ocorre</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Discreta</th>
                  <td>
                    As partículas mantêm a integridade — não se aglutinam — e conservam formato,
                    tamanho e densidade, sedimentando com velocidade constante.
                  </td>
                  <td>Caixa de areia.</td>
                </tr>
                <tr>
                  <th scope="row">Floculenta</th>
                  <td>
                    As partículas se aglomeram à medida que sedimentam: o tamanho aumenta (formação
                    de flocos) e, com ele, a velocidade de sedimentação.
                  </td>
                  <td>
                    Decantadores primários, parte superior dos secundários, flocos químicos em
                    tratamentos físico-químicos.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Zonal (em massa)</th>
                  <td>
                    Em altas concentrações de sólidos forma-se um “manto” que sedimenta como massa
                    única, com <strong>interface nítida</strong> entre líquido e sólido. A
                    velocidade de escoamento é fator crucial no dimensionamento.
                  </td>
                  <td>Decantadores secundários.</td>
                </tr>
                <tr>
                  <th scope="row">Por compressão</th>
                  <td>
                    Em concentrações ainda mais elevadas a sedimentação ocorre apenas por compressão
                    da estrutura das partículas devido à sua massa; parte da água é removida e o
                    volume de sólido se reduz.
                  </td>
                  <td>Fundo de decantadores secundários e adensadores por gravidade.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>As fases de uma sedimentação em batelada</h3>
          <ul class="key-points">
            <li>
              No início, todas as partículas estão em suspensão na zona B (concentração uniforme).
            </li>
            <li>À medida que decantam, aparece uma zona clara A em cima e o lodo C embaixo.</li>
            <li>Na etapa inicial, a altura z decresce a uma taxa constante.</li>
            <li>Em um certo momento aparece a zona D — de concentração não uniforme.</li>
            <li>A zona C é a camada de transição, cujo conteúdo de sólidos passa de B para D.</li>
            <li>
              Quando as zonas B e C desaparecem ocorre a primeira compressão: é o
              <strong>ponto crítico</strong>. Durante a compressão o líquido é expulso para cima da
              zona D e a espessura de D se reduz.
            </li>
          </ul>
        </article>

        <article id="equipamentos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Tanques de decantação</p>
              <h2>Equipamentos de sedimentação</h2>
            </div>
          </header>
          <p>
            A sedimentação industrial ocorre em <strong>tanques de decantação</strong> ou
            <strong>decantadores</strong>, que atuam como espessadores ou clarificadores: quando o
            produto é a <strong>lama</strong>, é um <strong>espessador</strong>; quando o produto é
            o <strong>líquido límpido</strong>, é um <strong>clarificador</strong>.
          </p>

          <h3>Decantadores com classificação de sólidos grosseiros</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Decantador de rastelos</h3>
              <p>
                A suspensão é alimentada num ponto intermediário de uma calha inclinada. Um conjunto
                de rastelos arrasta os grossos — que decantam facilmente — para a parte superior da
                calha. A agitação moderada promovida pelos rastelos mantém os finos em suspensão,
                retirados por um vertedor na borda inferior.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Decantador helicoidal</h3>
              <p>
                Semelhante ao anterior, com calha semicircular inclinada; o helicoide arrasta
                continuamente os grossos para a extremidade superior. O movimento lento do
                transportador evita a decantação dos finos, que saem pelo vertedor.
              </p>
            </section>
          </div>

          <h3>Para sólidos finos e operação em batelada</h3>
          <ul class="key-points">
            <li>
              <strong>Decantador em batelada:</strong> tanque cilíndrico com aberturas para
              alimentação e retirada. Enche-se com a suspensão, deixa-se em repouso para sedimentar
              e, após período pré-estabelecido, o líquido puro é decantado até que a lama apareça no
              efluente; a lama é removida por aberturas no fundo.
            </li>
            <li>
              <strong>Decantadores contínuos para finos:</strong> tanques rasos e de grande diâmetro
              com grades que giram lentamente e removem a lama. A suspensão é injetada na parte
              central; vertedores na borda retiram o líquido límpido; as grades (rastelos) raspam a
              lama para o centro, de onde é descarregada.
            </li>
          </ul>
          <p class="card-note">
            A escolha entre espessador e clarificador não depende do equipamento em si, mas do que
            se quer obter: lama concentrada ou líquido clarificado.
          </p>
        </article>

        <article id="coagulacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Sedimentação assistida</p>
              <h2>Coagulação e floculação</h2>
            </div>
          </header>
          <p>
            A sedimentação pode ser <strong>física</strong> (espontânea) ou
            <strong>físico-química assistida</strong>, com adição de coagulantes e/ou floculantes. O
            tratamento físico-químico reduz turbidez, cor e carga orgânica eliminando sólidos
            suspensos.
          </p>

          <h3>Por que as partículas não decantam sozinhas</h3>
          <p>
            A maioria das partículas insolúveis suspensas na água tem superfície carregada
            eletricamente pela adsorção de íons (principalmente hidroxilas). As cargas aumentam a
            repulsão entre partículas e dificultam a aglomeração e a formação de flocos maiores. A
            <strong>neutralização</strong> dessas cargas — a diminuição do potencial zeta — é o
            primeiro passo.
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Coagulação</h3>
              <p>
                Neutraliza as cargas negativas da matéria em suspensão e aglutina as partículas,
                para que se tornem maiores e sedimentem rapidamente. Os coagulantes (policloreto de
                alumínio, sulfato de alumínio, cloreto férrico) reagem com a alcalinidade natural ou
                adicionada formando polímeros como hidróxido de alumínio ou de ferro.
              </p>
              <p>
                Esses hidróxidos têm carga superficial positiva, neutralizam as cargas negativas dos
                coloides e os encapsulam na estrutura floculante; os flocos densos precipitam e a
                turbidez cai.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Floculação</h3>
              <p>
                Agrega as partículas coloidais já neutralizadas, tornando-as maiores e mais pesadas
                para acelerar a sedimentação — em geral com adição de um polímero.
              </p>
              <p>
                Os <strong>polieletrólitos</strong> são polímeros de proteínas e polissacarídeos de
                natureza sintética: <strong>catiônicos</strong> (ionizam-se e atuam como cátion),
                <strong>aniônicos</strong> (atuam como ânion) e <strong>não iônicos</strong> (não se
                ionizam ou ionizam muito pouco).
              </p>
            </section>
          </div>

          <h3>Auxiliares de coagulação e floculação</h3>
          <ul class="key-points">
            <li>
              Poliacrilamida, ácido algínico, quitosana, gelatina, carragenana, taninos e pectina.
            </li>
            <li>
              <strong>Carvão ativado em pó:</strong> grande poder de adsorção, empregado no
              tratamento de água com gosto e odor provocados por material orgânico.
            </li>
          </ul>

          <h3>Para que a aglutinação aconteça</h3>
          <p>
            A molécula do polímero precisa ser
            <strong>adsorvida nas superfícies de duas ou mais partículas</strong>. Três propriedades
            são fundamentais:
          </p>
          <ul class="key-points">
            <li><strong>Carga</strong> — neutraliza as cargas da matéria em suspensão.</li>
            <li>
              <strong>Grupo funcional</strong> — quanto mais atuante, mais fácil a adsorção das
              partículas ao polímero.
            </li>
            <li><strong>Peso molecular</strong> — influencia o tamanho final dos flóculos.</li>
          </ul>

          <h3>Jar test</h3>
          <p>
            Ensaio de laboratório que define as condições de operação: seleção do polímero, ajuste
            da dosagem, ajuste do pH ótimo, rotação ideal e tempo de sedimentação.
          </p>
        </article>

        <article id="centrifugacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Quando a gravidade não basta</p>
              <h2>Centrifugação</h2>
            </div>
          </header>
          <p>
            A centrifugação acelera a sedimentação de sólidos em suspensão por ação de forças
            centrífugas. Também separa <strong>líquidos imiscíveis</strong> — aplicação importante
            na indústria farmacêutica.
          </p>
          <p>
            O princípio é substituir a força da gravidade que atua sobre as partículas por uma força
            de maior intensidade. As forças centrífugas são tipicamente
            <strong>mil vezes maiores</strong> que a gravidade e podem atingir
            <strong>250 mil vezes</strong> a aceleração da gravidade nos equipamentos.
          </p>
          <p class="card-note">
            É exatamente essa característica que faz das centrífugas os equipamentos mecânicos mais
            eficientes na separação de sólidos — e também os mais caros, o que restringe o uso a
            produtos de alto valor agregado.
          </p>

          <h3>Separação líquido-líquido e sólido-líquido</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Líquido-líquido</h3>
              <p>
                Submete-se a mistura a rotação: o líquido <strong>mais denso</strong> fica no fundo
                do tubo e o menos denso na superfície.
              </p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Sólido-líquido</h3>
              <p>O <strong>sólido</strong> fica no fundo do tubo e o líquido na superfície.</p>
            </section>
          </div>

          <h3>Tipos de centrífuga</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Centrífugas decantadoras e filtrantes.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Funcionamento</th>
                  <th scope="col">Aplicação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Decantadora</th>
                  <td>
                    Tambor horizontal, vertical ou inclinado girando em alta rotação em torno do
                    eixo; as partículas são dirigidas à periferia. Operação contínua ou
                    semi-contínua.
                  </td>
                  <td>Clarificar ou espessar suspensões.</td>
                </tr>
                <tr>
                  <th scope="row">Filtrante</th>
                  <td>
                    Cesta que gira em alta velocidade em torno de eixo vertical ou horizontal, com
                    parede de tela ou placa perfurada. Os sólidos vão à periferia e formam uma torta
                    que engrossa durante a operação; o filtrado atravessa torta e tela e é recolhido
                    em tambor fixo.
                  </td>
                  <td>Material granular grosseiro ou sólidos cristalinos.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Aplicações</h3>
          <ul class="key-points">
            <li>Separação de membranas celulares de elementos figurados do sangue.</li>
            <li>Produção de soro.</li>
            <li>Separação de DNA.</li>
            <li>
              Separação de proteínas e anticorpos com densidades similares, mas massas diferentes —
              as partículas mais densas sedimentam primeiro.
            </li>
            <li>Purificação de insulina.</li>
          </ul>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Sedimentação = gravidade; centrifugação = força centrífuga; filtração = ΔP ou vácuo.
            </li>
            <li>Decantação livre &lt; 0,2%; influenciada de 0,2 a 40%; sedimentação &gt; 40%.</li>
            <li>Discreta, floculenta, zonal e por compressão — com exemplos de cada uma.</li>
            <li>Ponto crítico: quando as zonas B e C desaparecem e começa a compressão.</li>
            <li>Espessador → produto é a lama; clarificador → produto é o líquido límpido.</li>
            <li>Coagulação neutraliza carga (potencial zeta); floculação aumenta o tamanho.</li>
            <li>Jar test define polímero, dosagem, pH, rotação e tempo de sedimentação.</li>
            <li>F<sub>c</sub> é milhares de vezes a gravidade (até 250 mil × g).</li>
          </ul>
          <p class="study-note__source">
            Base: aulas “Sedimentação” e “Centrifugação” (Operações Unitárias, Profa. Dra. Joelise
            Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/mistura">
            <span>Anterior</span>
            ← Agitação e mistura
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/filtracao">
            <span>Próximo</span>
            Filtração →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
