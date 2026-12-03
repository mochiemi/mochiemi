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
        <span>Filtração</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Filtração</h1>
        <p class="intro__lead">
          Fundamentos da separação sólido-fluido por meio poroso: mecanismos, tortas compressíveis e
          incompressíveis, meios filtrantes, auxiliares de filtração, os principais filtros
          industriais, a filtração de ar por membranas e o equacionamento a pressão constante.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Slides 1 a 3 — Filtração</span>
          <span class="intro__chip">8 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#mecanismos">Mecanismos</a>
        <a href="#tortas">Tortas</a>
        <a href="#meios">Meios filtrantes</a>
        <a href="#auxiliares">Auxiliares</a>
        <a href="#equipamentos">Equipamentos</a>
        <a href="#membranas">Ar e membranas</a>
        <a href="#equacionamento">Equacionamento</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é filtração</h2>
            </div>
          </header>
          <p>
            Filtração é a operação unitária que separa uma
            <strong>mistura sólido-líquido em suspensão</strong> fazendo-a passar por uma
            <strong>parede porosa (filtro)</strong> sob a ação de uma
            <strong>diferença de pressão</strong>: uma das fases escoa e a outra é retida com
            eficácia variável.
          </p>
          <p>
            Formam-se duas correntes: a <strong>torta</strong> — a fase sólida que se acumula sobre
            o meio — e o <strong>filtrado</strong> — o fluido claro que atravessa.
          </p>

          <h3>Elementos da filtração</h3>
          <ul class="key-points">
            <li>Força motriz — diferença de pressão (ΔP) através do meio.</li>
            <li>Suspensão ou solução.</li>
            <li>Torta.</li>
            <li>Meio filtrante.</li>
            <li>Filtrado.</li>
          </ul>

          <h3>Classificação</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Objetivo de cada tipo de filtração.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Objetivo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Filtração com resíduo</th>
                  <td>Isolar e aproveitar os sólidos em suspensão no líquido.</td>
                </tr>
                <tr>
                  <th scope="row">Clarificação</th>
                  <td>Obter filtrados límpidos e altamente clarificados.</td>
                </tr>
                <tr>
                  <th scope="row">Filtração por membrana</th>
                  <td>
                    Separar o líquido intermicelar dos sólidos, filtrando sob pressão com uma
                    membrana semipermeável.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Os filtros podem funcionar por <strong>gravidade</strong> (coluna hidrostática), por
            <strong>força centrífuga</strong> ou por aplicação de <strong>pressão ou vácuo</strong>
            para aumentar a taxa de fluxo. O princípio industrial e o de laboratório é o mesmo —
            muda a quantidade de material. O aparelho de laboratório mais comum é o
            <strong>filtro de Büchner</strong>, ligado a um <strong>Kitasato</strong> com bomba de
            vácuo, porque a resistência ao escoamento aumenta durante a operação.
          </p>
        </article>

        <article id="mecanismos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Como as partículas são retidas</p>
              <h2>Mecanismos de filtração</h2>
            </div>
          </header>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Superficial (“peneiramento”)</h3>
              <p>
                As malhas do filtro retêm as partículas <strong>maiores</strong> e deixam passar as
                menores.
              </p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Profunda</h3>
              <p>
                A suspensão penetra até um ponto onde o diâmetro da partícula é menor que o diâmetro
                do poro; a retenção ocorre por <strong>restrição física ou adsorção</strong>.
              </p>
            </section>
          </div>
          <p>
            Há ainda a <strong>filtração com formação de torta</strong>: a torta depositada precisa
            ser suficientemente porosa para permitir o fluxo contínuo do fluido à medida que a
            filtração prossegue. Na prática, é o mecanismo que governa a maior parte das filtrações
            industriais.
          </p>
        </article>

        <article id="tortas" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">A resistência que cresce</p>
              <h2>Tortas compressíveis e incompressíveis</h2>
            </div>
          </header>
          <p>
            A espessura da torta depende da constituição do material retido, e as tortas se
            compactam de formas diferentes:
          </p>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Comportamento da torta sob pressão.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Comportamento</th>
                  <th scope="col">Materiais</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Incompressível</th>
                  <td>
                    A resistência global ao escoamento é <strong>constante</strong>, independente da
                    força aplicada — a incompressibilidade é função da rigidez do sólido.
                  </td>
                  <td>Partículas rígidas: cristalinas e granulados.</td>
                </tr>
                <tr>
                  <th scope="row">Compressível</th>
                  <td>
                    Sofrem deformação ao serem compactadas, e a resistência cresce com a pressão.
                  </td>
                  <td>Materiais coloidais, substâncias de natureza gordurosa e amorfa.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">
            Consequência prática: em tortas compressíveis,
            <strong>aumentar a pressão não aumenta proporcionalmente a vazão</strong> — a torta se
            compacta e a resistência sobe. É o fenômeno medido pelo coeficiente de compressibilidade
            nos exercícios de filtração.
          </p>
        </article>

        <article id="meios" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Onde a torta se apoia</p>
              <h2>Meios filtrantes</h2>
            </div>
          </header>
          <p>Um meio filtrante deve ser:</p>
          <ul class="key-points">
            <li><strong>Inerte</strong> — sem reagir nem se dissolver no líquido a filtrar.</li>
            <li>
              De <strong>resistência física</strong> — sem romper, inchar, distorcer ou enrugar.
            </li>
            <li>De <strong>retenção adequada</strong> dos sólidos, sem entupir.</li>
            <li>Permeável — permitir a passagem do fluido o máximo possível.</li>
          </ul>

          <h3>Formas de meio filtrante</h3>
          <ul class="key-points">
            <li>Leito poroso de materiais sólidos inertes.</li>
            <li>Conjunto de placas, marcos e telas em uma prensa.</li>
            <li>Conjunto de folhas duplas dentro de um tanque.</li>
            <li>Cilindro rotativo mergulhado na suspensão.</li>
            <li>Discos rotativos mergulhados na suspensão.</li>
            <li>Bolsas ou cartuchos dentro de uma carcaça.</li>
            <li>Membranas: microfiltração, nanofiltração e osmose reversa.</li>
          </ul>

          <h3>Fatores de seleção do filtro</h3>
          <ul class="key-points">
            <li>Resistência específica do meio poroso de filtração.</li>
            <li>Quantidade de suspensão a ser filtrada.</li>
            <li>Concentração de sólidos na suspensão.</li>
            <li>Facilidade de descarregar a torta formada.</li>
          </ul>
        </article>

        <article id="auxiliares" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Quando a torta entope</p>
              <h2>Auxiliares de filtração</h2>
            </div>
          </header>
          <p>
            São <strong>substâncias inertes</strong> usadas para aumentar a velocidade de filtração
            e o grau de clarificação. Sua finalidade é formar uma estrutura em rede
            <strong>rígida, porosa e permeável</strong>, que retenha as partículas em suspensão e
            deixe o líquido fluir livremente pelos seus canalículos.
          </p>

          <h3>Características exigidas</h3>
          <ul class="key-points">
            <li>Partículas isentas de impureza, inertes, insolúveis e incompressíveis.</li>
            <li>Estrutura que permita formar uma torta permeável.</li>
            <li>Distribuição de tamanho de partícula adequada à retenção dos sólidos.</li>
            <li>Capacidade de se manterem suspensos no líquido.</li>
            <li>Isentos de umidade quando a incorporação de água é indesejável.</li>
          </ul>

          <h3>Como são usados</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Pré-revestimento (pré-capa)</h3>
              <p>Aumenta a porosidade da torta e minimiza a resistência ao escoamento.</p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Misturado à suspensão</h3>
              <p>
                Impede a adesão de compostos gelatinosos, evita a obstrução e produz filtrado mais
                límpido. Também existe o uso misto: pré-capa + mistura.
              </p>
            </section>
          </div>
        </article>

        <article id="equipamentos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Tipos de filtro</p>
              <h2>Equipamentos industriais</h2>
            </div>
          </header>
          <p>
            Os filtros são classificados pela operação — <strong>contínua</strong> ou
            <strong>batelada</strong> — e pela força motriz — <strong>vácuo</strong> ou
            <strong>pressão</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Principais filtros e suas características.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Filtro</th>
                  <th scope="col">Funcionamento</th>
                  <th scope="col">Observações</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Leito poroso</th>
                  <td>
                    Camada de cascalho grosso sobre placa perfurada ou com ranhuras e, acima, areia
                    fina que atua realmente como filtro.
                  </td>
                  <td>
                    O mais simples; tratamento de água potável com grandes volumes de líquido e
                    pequenas quantidades de sólidos.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Filtro-prensa</th>
                  <td>
                    Estrutura de aço carbono maciço com placas filtrantes recobertas por elementos
                    permeáveis, gerando passagem forçada da suspensão; inclui moto-bomba, papel
                    filtrante, válvula de segurança e manômetro.
                  </td>
                  <td>
                    Um dos mais usados na indústria. Torta compacta (até ~70% de sólidos), filtrado
                    com baixo teor de impurezas, baixo consumo de energia, robustez e baixa
                    manutenção. Aplicado em efluentes, lodos, minérios, pigmentos, amido, gelatina e
                    na indústria farmacêutica.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Tambor rotativo a vácuo</th>
                  <td>
                    Tambor recoberto com meio filtrante e válvula automática central que comanda o
                    ciclo de filtração, secagem, lavagem e descarga; o filtrado sai pelo eixo de
                    rotação e há passagens separadas para filtrado e líquido de lavagem.
                  </td>
                  <td>
                    Filtra, lava e descarrega a torta de forma <strong>contínua</strong>; ar
                    comprimido auxilia a raspadeira de facas.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Discos rotativos</th>
                  <td>
                    Discos verticais girando parcialmente submersos, com setores ligados ao eixo por
                    tubos até um coletor e a válvula rotativa.
                  </td>
                  <td>
                    Mesmo princípio do tambor, mas lavagem e raspagem menos eficientes; vantagem:
                    grande área filtrante por unidade de área de implantação.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Horizontal</th>
                  <td>
                    Células horizontais de filtração presas a uma estrutura circular que passam
                    pelos pontos de alimentação e de lavagem; filtrado e águas de lavagem retirados
                    por sucção pela parte inferior.
                  </td>
                  <td>
                    Opera a vácuo e permite <strong>três lavagens em contracorrente</strong>; tempos
                    de filtração e lavagem reguláveis.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="membranas" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">Filtração fina</p>
              <h2>Filtração de ar e filtração por membranas</h2>
            </div>
          </header>

          <h3>Materiais fibrosos (lã de vidro)</h3>
          <ul class="key-points">
            <li>
              O meio ocupa o centro do recipiente; a espessura depende da vazão de ar e do diâmetro,
              e a altura do meio varia de 1,3 a 1,8 m.
            </li>
            <li>
              Sustentada por grades de ferro e comprimida por outra grade superior, para evitar
              caminhos preferenciais.
            </li>
            <li>
              O ar de alimentação é aquecido para evitar condensação — camada úmida reduz a
              eficiência e favorece microrganismos. Resistores auxiliam na esterilização (calor
              seco).
            </li>
            <li>
              Condensados comprimem a malha, exigindo reenchimentos periódicos; a lã é esterilizada
              a cada processo e reparada em média a cada 6 meses — desvantagens que motivaram a
              busca por membranas poliméricas.
            </li>
          </ul>

          <h3>Filtros HEPA</h3>
          <ul class="key-points">
            <li>
              Solução adequada para esterilizar o ar em elevadas vazões: baixo custo, sem consumo de
              energia e bastante confiáveis; usados em indústrias, laboratórios e hospitais.
            </li>
            <li>
              Meios: papel, carvão e algodão → lã de vidro → hoje membranas poliméricas (nylon,
              teflon, ésteres de celulose, polipropileno e silicone).
            </li>
            <li>Cada sistema deve ter pelo menos um filtro para garantir a esterilização do ar.</li>
          </ul>

          <h3>Membranas poliméricas</h3>
          <ul class="key-points">
            <li>
              Microporosas e hidrofóbicas, com alta retenção: são os
              <strong>filtros absolutos</strong>.
            </li>
            <li>
              Esterilizadas por vapor úmido e depois secas; acúmulo de água favorece microrganismos
              e aumenta a perda de carga.
            </li>
            <li>
              Fornecidas como discos ou, na indústria, como cartuchos com várias membranas. O número
              de filtros no cartucho depende da vazão de ar (exige baixa velocidade para reduzir
              perda de carga).
            </li>
            <li>
              A retenção de aerossóis <strong>independe da velocidade de alimentação</strong> — o
              que não ocorre em materiais fibrosos — mas pode causar aumento de perda de carga e
              vibrações que danificam as membranas.
            </li>
            <li>
              Vazão: Q = v · A (vazão = velocidade de alimentação × área do sistema filtrante).
            </li>
          </ul>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Escalas de filtração por membrana em suspensões líquido-sólido.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Processo</th>
                  <th scope="col">O que retém</th>
                  <th scope="col">Observação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Microfiltração</th>
                  <td>Partículas de tamanho mícron — bactérias, bolores, leveduras, pigmentos.</td>
                  <td>Maiores que as separadas na ultrafiltração.</td>
                </tr>
                <tr>
                  <th scope="row">Ultrafiltração</th>
                  <td>Solutos de alta massa molecular — proteínas, polímeros.</td>
                  <td>
                    Membranas muito mais porosas que na osmose reversa; fala-se em
                    <em>retenção</em>. Sucos e purificação de enzimas.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Nanofiltração</th>
                  <td>Solutos de baixa massa molecular, peptídeos.</td>
                  <td>Concentração e desmineralização.</td>
                </tr>
                <tr>
                  <th scope="row">Osmose reversa</th>
                  <td>Solutos de baixa massa molecular — inclusive os sais da água do mar.</td>
                  <td>
                    Reverte o fluxo natural da osmose aplicando pressão diferencial no sentido
                    contrário; dessalinização.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Aplicações na indústria farmacêutica e biotecnológica</h3>
          <ul class="key-points">
            <li>Purificação e concentração de aminoácidos e de proteínas.</li>
            <li>
              Concentração e desmineralização do plasma sanguíneo (após remoção das células por
              centrifugação).
            </li>
            <li>Concentração de peptídeos (nanofiltração).</li>
            <li>Penicilina: purificar e concentrar o caldo.</li>
            <li>
              Somatotropina, bacitracina, cefalosporina, lisozima, estreptomicina, neomicina e
              tetraciclina.
            </li>
            <li>
              Enzimas: proteases, peroxidases, nitrila hidratases, β-galactosidases, lipases, álcool
              desidrogenases.
            </li>
            <li>Ácidos láctico, butírico, cítrico e acético.</li>
          </ul>
        </article>

        <article id="equacionamento" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">08</span>
            <div>
              <p class="card-heading__eyebrow">Dimensionamento</p>
              <h2>Equacionamento da filtração</h2>
            </div>
          </header>
          <p>
            As equações permitem visualizar os fatores de maior influência no processo. As
            resistências ao escoamento são de duas origens: o
            <strong>meio filtrante</strong> (R<sub>m</sub>) e a <strong>torta</strong> (resistência
            específica α).
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Perda de carga na torta</h3>
              <p class="equation">ΔP<sub>t</sub> = μ · α · W · V / (A² · v<sub>s</sub>)</p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Perda de carga no meio</h3>
              <p class="equation">ΔP<sub>m</sub> = μ · R<sub>m</sub> · v<sub>s</sub></p>
            </section>
          </div>

          <p>
            Como a velocidade superficial (v<sub>s</sub>) é difícil de medir, substitui-se por v<sub
              >s</sub
            >
            = (1/A)·dV/dθ. Para <strong>pressão constante</strong>, a integração resulta em:
          </p>
          <p class="equation">θ/V = μ·α·W·V / (2·A²·ΔP) + μ·R<sub>m</sub> / (A·ΔP)</p>
          <p class="factor__example">
            α = resistência da torta; R<sub>m</sub> = resistência do meio filtrante; W = quantidade
            de torta formada por volume de filtrado; A = área de filtração; μ = viscosidade do
            fluido; V = volume de filtrado; θ = tempo.
          </p>
          <p>
            A relação é <strong>linear</strong> entre θ/V e V: o coeficiente angular permite obter α
            e o coeficiente linear, R<sub>m</sub> — é o método gráfico experimental de determinação
            das resistências.
          </p>

          <h3>Como aumentar a vazão de filtrado</h3>
          <ul class="key-points">
            <li>Aumentar a diferença de pressão.</li>
            <li>Aumentar a área transversal de filtração.</li>
            <li>Diminuir as resistências ao escoamento (da torta e do meio).</li>
          </ul>

          <h3>Filtro contínuo: tempo de ciclo × tempo de filtração</h3>
          <p>
            Em um filtro contínuo, a alimentação, a torta e o filtrado se movimentam com velocidade
            constante, e o ciclo tem quatro fases: formação da torta, lavagem e secagem,
            descarregamento da torta e zona morta. A equação usa apenas o tempo de
            <strong>formação da torta</strong>:
          </p>
          <p class="equation">θ = f · θ<sub>c</sub></p>
          <p class="factor__example">
            f = fração do ciclo usada na formação da torta (no tambor rotativo, a fração submersa na
            suspensão); θ<sub>c</sub> = tempo do ciclo. A resistência do meio pode ser desprezada
            frente à da torta.
          </p>
          <p class="card-note">
            A dedução completa, o método gráfico passo a passo e três exercícios resolvidos —
            determinação de α e R<sub>m</sub>, projeto de filtro de tambor rotatório e efeito da
            pressão na compressibilidade — estão na página de exercícios.
          </p>
          <p class="topic-nav">
            <router-link
              class="topic-nav__link"
              to="/resumins/unifal/operacoes/filtracao/exercicios"
            >
              <span>Exercícios resolvidos</span>
              Filtração: duplas e resistência da torta →
            </router-link>
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>Força motriz da filtração = diferença de pressão (ou vácuo).</li>
            <li>Torta × filtrado; resistências: torta (α) e meio filtrante (R<sub>m</sub>).</li>
            <li>Mecanismos: superficial, profunda e com formação de torta.</li>
            <li>
              Incompressível → resistência constante; compressível → resistência cresce com ΔP.
            </li>
            <li>Auxiliares de filtração: pré-capa e/ou misturados à suspensão.</li>
            <li>Filtro-prensa: torta até ~70% de sólidos; tambor rotativo: operação contínua.</li>
            <li>Membranas poliméricas = filtros absolutos; retenção independe da velocidade.</li>
            <li>θ/V vs V é linear a P constante; angular → α, linear → R<sub>m</sub>.</li>
            <li>Filtro contínuo: θ<sub>filtração</sub> = f · θ<sub>ciclo</sub>.</li>
          </ul>
          <p class="study-note__source">
            Base: slides 1 a 3 de Filtração (Operações Unitárias, Profa. Dra. Joelise Angelotti —
            UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/sedimentacao">
            <span>Anterior</span>
            ← Sedimentação e centrifugação
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/transferencia-massa">
            <span>Próximo</span>
            Transferência de massa →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
