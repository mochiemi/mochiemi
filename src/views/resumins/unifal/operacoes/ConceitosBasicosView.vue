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
        <span>Conceitos básicos</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Conceitos básicos</h1>
        <p class="intro__lead">
          O que distingue operação unitária de processo unitário, como as operações se classificam,
          os conceitos que atravessam a disciplina inteira — equilíbrio, força motriz, configuração
          de fluxo, regime de operação — e as unidades com que tudo isso é medido.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aulas 1 e 2 — Introdução</span>
          <span class="intro__chip">7 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Operação × processo</a>
        <a href="#consideracoes">Considerações gerais</a>
        <a href="#classificacao">Classificação</a>
        <a href="#equilibrio">Equilíbrio e força motriz</a>
        <a href="#separacoes">Separações</a>
        <a href="#fluxo">Configuração de fluxo</a>
        <a href="#unidades">Dimensões e unidades</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>Operação unitária × processo unitário</h2>
            </div>
          </header>
          <p>
            Um processo industrial é um conjunto de etapas que modificam a composição química ou
            certas propriedades físicas do material. Quando a etapa promove apenas
            <strong>transformação física</strong>, ela é uma <strong>operação unitária</strong>;
            quando promove <strong>reação química</strong>, é um <strong>processo unitário</strong>
            (conversão química).
          </p>
          <div class="formula" aria-label="Definição de operações unitárias de D. Little, 1915">
            <span>
              «Uma sequência amplamente variável de etapas pode ser reduzida a operações unitárias.
              Estas são independentes do material que está sendo processado, ficando a diferença por
              conta da diversidade de condições — temperatura, pressão — e das limitações dos
              materiais de construção e do projeto de equipamentos.»
            </span>
          </div>
          <p class="card-note">
            Definição de <strong>D. Little (1915)</strong>. É essa independência do material que
            permite estudar o refino de petróleo, a destilação de álcool e a extração de um
            princípio ativo com o <em>mesmo</em> equacionamento — mudam apenas detalhes construtivos
            e as propriedades particulares das substâncias.
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Operação unitária</h3>
              <ul class="comparison-list">
                <li>Transformação de ordem <strong>física</strong>.</li>
                <li>Não altera a natureza química do material.</li>
                <li>
                  Exemplos: destilação, secagem, cominuição, filtração, extração, sedimentação,
                  absorção, adsorção, fluidização, mistura e peneiramento.
                </li>
              </ul>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Processo unitário</h3>
              <ul class="comparison-list">
                <li>Conversão <strong>química</strong>.</li>
                <li>Altera a natureza química do material.</li>
                <li>
                  Exemplos: fermentação, oxidação, hidrogenação, hidrólise, calcinação,
                  neutralização, esterificação e polimerização.
                </li>
              </ul>
            </section>
          </div>
          <p class="card-note">
            <strong>Separar é o verbo.</strong> A separação dos componentes é o objetivo principal
            das operações unitárias — destilação, extração, peneiramento, filtração, sedimentação,
            centrifugação e adsorção existem para isso.
          </p>
        </article>

        <article id="consideracoes" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Cinco ideias que organizam tudo</p>
              <h2>Considerações gerais sobre as operações unitárias</h2>
            </div>
          </header>
          <ul class="key-points">
            <li>
              As operações unitárias descrevem processos em que ocorrem
              <strong>fenômenos físicos</strong>, com evoluções de massa, de energia ou de ambas.
            </li>
            <li>
              <strong>Operações diferentes servem para a mesma finalidade</strong> — separar sólidos
              de líquidos, por exemplo, pode ser feito por filtração, sedimentação ou centrifugação.
            </li>
            <li>
              <strong>Uma mesma operação serve para finalidades diferentes</strong>: a filtração
              resolve separações sólido-líquido e sólido-gás.
            </li>
            <li>
              <strong>Uma mesma operação pode ser realizada em equipamentos diferentes</strong>: a
              cristalização ocorre em tanques agitados, evaporadores e dessalinizadores.
            </li>
            <li>
              <strong>Em um mesmo equipamento podem ocorrer operações diferentes</strong>: em
              tanques agitados, extração e cristalização.
            </li>
          </ul>
          <p class="card-note">
            Consequência para o estudo: aprender a operação é aprender o <em>mecanismo físico</em>,
            não memorizar um equipamento. O equipamento é a implementação do mecanismo.
          </p>
        </article>

        <article id="classificacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Mapa da disciplina</p>
              <h2>Como as operações se classificam</h2>
            </div>
          </header>
          <p>
            A classificação <strong>não é fixa</strong>: varia de autor para autor, porque pode se
            basear no modelo físico que reproduz a ação, na expressão matemática que a descreve ou
            no equipamento utilizado. A divisão mais usada em sala é pelo
            <strong>modelo físico envolvido</strong>:
          </p>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Classificação pelo modelo físico — com exemplos do material da disciplina.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Grupo</th>
                  <th scope="col">O que caracteriza</th>
                  <th scope="col">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Mecânicas — sem umidade</th>
                  <td>Sólidos, praticamente a seco.</td>
                  <td>
                    Cominuição (britagem e moagem), peneiramento (tamisação), transporte de sólidos,
                    mistura de sólidos, armazenamento.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Mecânicas — com umidade</th>
                  <td>Sólidos em suspensão e fluidos.</td>
                  <td>
                    Bombeamento, mistura e agitação de fluidos, fluidização, ciclonagem,
                    sedimentação, filtração, centrifugação.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Transferência de calor</th>
                  <td>Troca térmica: condução, convecção, radiação.</td>
                  <td>Aquecimento, resfriamento, trocadores de calor, evaporadores.</td>
                </tr>
                <tr>
                  <th scope="row">Transferência de massa</th>
                  <td>Separação de fluidos miscíveis por diferença de propriedades.</td>
                  <td>Destilação, absorção, adsorção, extração.</td>
                </tr>
                <tr>
                  <th scope="row">Calor e massa simultâneos</th>
                  <td>Mudança de fase acoplada à difusão.</td>
                  <td>Secagem, umidificação, evaporação, cristalização.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Transporte e armazenamento de fluidos</h3>
          <p>
            Dentro das operações mecânicas com umidade está o conjunto que move o processo:
            <strong>bombas</strong> (centrífugas, de rotor; de deslocamento positivo, de pistão),
            <strong>válvulas</strong> de controle e bloqueio, <strong>tubulações</strong>,
            <strong>medidores de vazão</strong> e <strong>vasos pressurizados</strong>.
          </p>

          <h3>Como se estuda uma operação unitária</h3>
          <p>
            Estudar essas etapas exige <strong>física</strong>, <strong>físico-química</strong>,
            <strong>fenômenos de transporte</strong>, formulação matemática (modelagem), métodos
            numéricos e computacionais e informática. O modelo matemático se constrói em três
            passos:
          </p>
          <ol class="steps">
            <li><strong>Projeção</strong> do problema em termos matemáticos.</li>
            <li><strong>Solução</strong> do problema matemático.</li>
            <li><strong>Tradução</strong> do resultado em significância física.</li>
          </ol>

          <div class="worked-example">
            <h3>Exemplo de modelagem: coar café em um filtro de papel</h3>
            <p>
              Quais variáveis influenciam o processo? A porosidade inicial do papel, a porosidade da
              borra, a altura inicial da suspensão, a velocidade de crescimento da espessura da
              torta, a velocidade de diminuição do nível da suspensão e as propriedades dos
              materiais (densidade, viscosidade…).
            </p>
            <p>
              Organizadas em um modelo, essas variáveis produzem uma equação de escoamento através
              de meio poroso — a mesma forma que descreve a queda de pressão em uma torta de
              filtração:
            </p>
            <p class="equation">
              dP/dL = k₃ · μ · U · (1 − ε)² · S<sub>p</sub>² / (ε³ · V<sub>p</sub>²)
            </p>
            <p class="factor__example">
              P = pressão; L = espessura da torta; k₃ = parâmetro empírico; μ = viscosidade do
              filtrado; U = velocidade linear; ε = porosidade da torta; S<sub>p</sub> = superfície
              de uma partícula; V<sub>p</sub> = volume de uma partícula.
            </p>
          </div>
          <p class="card-note">
            Repare no que a equação diz: a perda de carga cresce com a viscosidade e com a
            velocidade, cresce com o quadrado da superfície específica (partículas finas resistem
            muito mais) e cai com o cubo da porosidade — pequenas mudanças na porosidade mudam tudo.
          </p>
        </article>

        <article id="equilibrio" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">O conceito que sustenta a disciplina</p>
              <h2>Equilíbrio e força motriz</h2>
            </div>
          </header>
          <p>
            Um sistema está em <strong>equilíbrio</strong> quando suas características
            <strong>não mudam com o tempo</strong> e tendem a permanecer assim indefinidamente, a
            não ser que ele seja perturbado externamente. É uma <strong>lei da natureza</strong>:
            propriedades fluem de regiões de elevada “concentração” para as de baixa “concentração”.
          </p>
          <p>
            <strong>Força motriz</strong> é a força impulsora, que faz mover ou ocasiona movimento:
            quando duas substâncias ou fases que não estão em equilíbrio são justapostas, ocorrem
            modificações que aproximam o sistema do equilíbrio. A força motriz é justamente a
            <strong>diferença entre a condição inicial e a condição de equilíbrio</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Propriedade que flui × força termodinâmica × fenômeno resultante.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Propriedade que flui</th>
                  <th scope="col">Força termodinâmica</th>
                  <th scope="col">Fenômeno resultante</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Energia elétrica</th>
                  <td>Diferença de potencial elétrico</td>
                  <td>Corrente elétrica</td>
                </tr>
                <tr>
                  <th scope="row">Corpos que caem de 1 para 2</th>
                  <td>Diferença de altura</td>
                  <td>Energia potencial em cinética</td>
                </tr>
                <tr>
                  <th scope="row">Energia mecânica</th>
                  <td>Diferença de pressão</td>
                  <td>Transporte de quantidade de movimento</td>
                </tr>
                <tr>
                  <th scope="row">Energia térmica</th>
                  <td>Diferença de temperatura</td>
                  <td>Transporte de calor</td>
                </tr>
                <tr>
                  <th scope="row">Matéria (massa)</th>
                  <td>Diferença de concentração</td>
                  <td>Transporte de massa</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">
            <strong>Exemplo:</strong> vapor de água a T<sub>i</sub> em contato com água a T<sub
              >f</sub
            >
            &gt; T<sub>i</sub> — há transferência de energia (calor) da fase vapor para a fase
            líquida até igualar as temperaturas. A diferença inicial é a força motriz.
          </p>
        </article>

        <article id="separacoes" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">O objetivo da maioria</p>
              <h2>Separações</h2>
            </div>
          </header>
          <p>
            Ocorre a <strong>transferência preferencial de um constituinte</strong>, presente em uma
            solução homogênea, para uma segunda fase que possa ser
            <strong>fisicamente separada</strong> da mistura residual.
          </p>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Separação simples</h3>
              <p>Fases fisicamente diferentes — por exemplo, sólido e líquido.</p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Separação difícil</h3>
              <p>
                Duas fases sólidas, ou dois líquidos com densidades semelhantes. Exige equipamentos
                mais elaborados (centrífuga, colunas multiestágio).
              </p>
            </section>
          </div>
          <p>
            Para separar componentes de uma mistura homogênea usam-se as
            <strong>diferenças de propriedades</strong> dos constituintes — solubilidade,
            volatilidade. Quanto maior a diferença, mais fácil e mais econômica a separação; a
            escolha também considera energia, custo e disponibilidade dos materiais, impacto
            ambiental e integração da etapa no processo global.
          </p>
        </article>

        <article id="fluxo" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Como as correntes se encontram</p>
              <h2>Configuração de fluxo e regime de operação</h2>
            </div>
          </header>
          <p>
            Em muitas operações de transferência de energia ou de material é necessário colocar duas
            correntes de fluido em contato para que ocorra a modificação no sentido do equilíbrio. A
            transferência pode ser realizada em
            <strong>escoamento paralelo</strong> (as duas correntes fluem na mesma direção) ou em
            <strong>escoamento contracorrente</strong> (em direções opostas).
          </p>
          <p class="card-note">
            <strong>Por que o contracorrente importa:</strong> em um trocador de calor, o
            contracorrente permite que a corrente afluente quente eleve a corrente efluente fria a
            uma temperatura <em>superior</em> à da corrente quente que sai do equipamento — algo
            impossível em paralelo.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Regimes de operação.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Regime</th>
                  <th scope="col">Características</th>
                  <th scope="col">Onde é usado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Descontínuo ou batelada</th>
                  <td>
                    Tem início e fim, é dependente do tempo (transiente ou não permanente: varia com
                    o tempo). Exemplos: resfriamento de um corpo sólido e filtração de café.
                  </td>
                  <td>
                    Pequenas escalas ou produtos corrosivos; mais frequente em indústrias
                    farmacêuticas, de alimentos e química fina.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Contínuo</th>
                  <td>
                    Estado permanente: as condições não variam com o tempo. Se a filtração ocorresse
                    com alimentação contínua da suspensão, sem variação de altura e com remoção da
                    torta, seria contínua.
                  </td>
                  <td>Preferível e mais vantajoso em escala industrial.</td>
                </tr>
                <tr>
                  <th scope="row">Semi-contínuo</th>
                  <td>Combinação: parte do sistema opera em batelada e parte em contínuo.</td>
                  <td>Situações intermediárias de processo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="unidades" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">A ferramenta do cálculo</p>
              <h2>Dimensões, unidades e propriedades</h2>
            </div>
          </header>
          <p>
            <strong>Dimensão</strong> é a descrição de um tipo particular de grandeza (comprimento,
            tempo, massa, força, temperatura). <strong>Unidade</strong> é a medida usada
            habitualmente para medir essa grandeza (metro, segundo, quilograma, newton, graus
            Celsius).
          </p>
          <p>
            Dos sistemas existentes, três merecem destaque: o <strong>inglês</strong> (EUA e Reino
            Unido), o <strong>CGS</strong> (trabalhos científicos) e o
            <strong>Sistema Internacional (SI)</strong>, usado em quase todo o mundo moderno para
            uniformizar medições e relações internacionais.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Unidades típicas nos três sistemas.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Dimensão</th>
                  <th scope="col">Inglês</th>
                  <th scope="col">CGS</th>
                  <th scope="col">SI</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Comprimento (L)</th>
                  <td>pé, ft</td>
                  <td>centímetro, cm</td>
                  <td>metro, m</td>
                </tr>
                <tr>
                  <th scope="row">Tempo (θ)</th>
                  <td>hora, h</td>
                  <td>segundo, s</td>
                  <td>segundo, s</td>
                </tr>
                <tr>
                  <th scope="row">Massa (M)</th>
                  <td>libra, lb</td>
                  <td>grama, g</td>
                  <td>quilograma, kg</td>
                </tr>
                <tr>
                  <th scope="row">Força (F)</th>
                  <td>libra-força, lbf</td>
                  <td>dina, dyn</td>
                  <td>newton, N</td>
                </tr>
                <tr>
                  <th scope="row">Energia (H)</th>
                  <td>Btu</td>
                  <td>erg (ou cal)</td>
                  <td>joule, J</td>
                </tr>
                <tr>
                  <th scope="row">Temperatura (T)</th>
                  <td>°F</td>
                  <td>°C</td>
                  <td>K (ou °C)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Regra para trabalhar com unidades</h3>
          <p>
            Trate as unidades como símbolos algébricos: pode-se somar, subtrair ou equacionar
            unidades
            <strong>equivalentes</strong>, mas não unidades de dimensões diferentes.
          </p>
          <ul class="key-points">
            <li>5 kg + 3 cal não tem significado — dimensões diferentes.</li>
            <li>10 lb + 5 g pode ser executado, convertendo antes para a mesma unidade.</li>
            <li>
              10 cm ÷ 4 s = 2,5 cm/s — na multiplicação e divisão, unidades diferentes podem se
              combinar.
            </li>
            <li>1 hp + 300 W = 746 W + 300 W = 1046 W.</li>
          </ul>

          <h3>Pressão</h3>
          <p class="equation">P = F / A</p>
          <p>
            No SI em pascal (Pa = N/m²), no CGS em dina/cm², no inglês em psi. Medidas práticas:
            mmHg, mca, cmca e atm.
          </p>
          <p class="equation">
            1 atm = 760 mmHg = 101 230 Pa = 101,23 kPa = 14,7 psi = 10,33 mca = 10 330 kgf/m²
          </p>

          <div class="worked-example">
            <h3>Conversões de aula</h3>
            <p>
              Um avião a duas vezes a velocidade do som (1100 ft/s) voa a 1500 mi/h. E 400 in³/dia
              equivalem a 4,56 cm³/min.
            </p>
            <p class="factor__example">
              Estratégia única: escrever a unidade de partida, multiplicar por fatores de conversão
              em que numerador e denominador representam a mesma quantidade, e cancelar as unidades.
            </p>
          </div>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Operação unitária = transformação física (Little, 1915); processo unitário = conversão
              química.
            </li>
            <li>
              Mesma operação, fins diferentes; operações diferentes, mesmo fim; um equipamento,
              várias operações.
            </li>
            <li>Classificação pelo modelo físico: mecânicas, calor, massa, calor + massa.</li>
            <li>Modelo matemático: projeção, solução e tradução física.</li>
            <li>
              Equilíbrio = características constantes no tempo; força motriz = diferença até o
              equilíbrio.
            </li>
            <li>Contracorrente permite aproximação térmica maior que o paralelo.</li>
            <li>Batelada é transiente; contínuo é estado permanente.</li>
            <li>1 atm = 760 mmHg = 101,23 kPa = 10,33 mca.</li>
          </ul>
          <p class="study-note__source">
            Base: aulas introdutórias e “Conceitos Básicos” de Operações Unitárias (Profa. Dra.
            Joelise Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes">
            <span>Voltar</span>
            ← Todos os tópicos
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/fluidos">
            <span>Próximo</span>
            Propriedades dos fluidos →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
