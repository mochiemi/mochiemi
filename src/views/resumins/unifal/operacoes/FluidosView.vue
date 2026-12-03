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
        <span>Propriedades dos fluidos</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Propriedades dos fluidos</h1>
        <p class="intro__lead">
          Massa específica, peso específico, pressão e viscosidade: as propriedades que entram no
          dimensionamento de bombas e tubulações — e a reologia que explica por que uma pomada, um
          ketchup e a água não se comportam do mesmo jeito.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 7 — Fluidos</span>
          <span class="intro__chip">7 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">O que é fluido</a>
        <a href="#propriedades">Propriedades</a>
        <a href="#pressao">Pressão</a>
        <a href="#medidores">Medidores e Stevin</a>
        <a href="#viscosidade">Viscosidade</a>
        <a href="#reologia">Classificação reológica</a>
        <a href="#aplicacao">Reologia na farmácia</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é um fluido</h2>
            </div>
          </header>
          <p>
            Na definição elementar, fluido é “qualquer substância que não tem forma própria e assume
            o formato do recipiente”. Na definição rigorosa, é a
            <strong
              >substância que se deforma continuamente quando submetida a uma força tangencial
              constante</strong
            >
            — gases, líquidos e sólidos fluidizados.
          </p>
          <p>
            <strong>Mecânica dos fluidos</strong> é o estudo dos fluidos em movimento ou em repouso
            e dos efeitos sobre superfícies sólidas ou outros fluidos, importante no cotidiano
            (escoamento em tubos e dutos).
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Sólido</h3>
              <p>
                Moléculas ou cristais oscilam em torno de posições fixas. Sob tensão de
                cisalhamento, sofre <strong>deformação elástica</strong>: mantida a força, atinge
                uma nova configuração de equilíbrio estático.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Fluido</h3>
              <p>
                <strong>Deformação permanente</strong>: deforma-se continuamente e não alcança nova
                posição de equilíbrio estático. Líquidos têm interação intermolecular forte e
                assumem a forma do recipiente, mas mantêm o volume; gases têm interação fraca e
                preenchem completamente o recipiente.
              </p>
            </section>
          </div>
          <p class="card-note">
            <strong>Experiência das duas placas:</strong> uma camada de fluido desliza sobre a outra
            e existe atrito entre as camadas. A razão entre a tensão aplicada e a taxa de deformação
            é a viscosidade do fluido.
          </p>
        </article>

        <article id="propriedades" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">O conjunto básico</p>
              <h2>Massa específica, densidade e peso específico</h2>
            </div>
          </header>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Propriedades dos fluidos e suas unidades.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Propriedade</th>
                  <th scope="col">Definição</th>
                  <th scope="col">Unidades</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Massa específica (ρ)</th>
                  <td>Massa por volume: ρ = m/V.</td>
                  <td>kg/m³ (SI); g/cm³ (CGS); lb/ft³ (inglês).</td>
                </tr>
                <tr>
                  <th scope="row">Densidade relativa (d)</th>
                  <td>
                    Razão entre a massa específica de uma substância e a de outra tomada como
                    referência — água a 4 °C (mais usada) ou ar a 0 °C.
                  </td>
                  <td>Adimensional.</td>
                </tr>
                <tr>
                  <th scope="row">Peso específico (γ)</th>
                  <td>Força-peso por volume: γ = G/V.</td>
                  <td>N/m³ (SI); dina/cm³ (CGS); lbf/ft³ (inglês).</td>
                </tr>
                <tr>
                  <th scope="row">Viscosidade (μ)</th>
                  <td>Resistência interna ao escoamento; relaciona tensão e taxa de deformação.</td>
                  <td>
                    N·s/m² (SI); dina·s/cm² = poise (CGS); cm²/s — stoke — para a viscosidade
                    cinemática.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Calor específico (c<sub>p</sub>)</th>
                  <td>Calor necessário para elevar em um grau uma unidade de massa.</td>
                  <td>c<sub>p,H₂O</sub> = 1 cal/(g·K) = 4,18 J/(g·°C).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Valores de referência</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Massa específica de fluidos usuais (kg/m³).
              </caption>
              <thead>
                <tr>
                  <th scope="col">Fluido</th>
                  <th scope="col" class="num">ρ (kg/m³)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Água destilada (4 °C)</th>
                  <td class="num">1000</td>
                </tr>
                <tr>
                  <th scope="row">Água do mar (4 °C)</th>
                  <td class="num">1022 a 1030</td>
                </tr>
                <tr>
                  <th scope="row">Ar atmosférico a 1 atm (0 °C)</th>
                  <td class="num">1,29</td>
                </tr>
                <tr>
                  <th scope="row">Ar atmosférico a 1 atm (15 °C)</th>
                  <td class="num">1,22</td>
                </tr>
                <tr>
                  <th scope="row">Mercúrio</th>
                  <td class="num">13 590 a 13 650</td>
                </tr>
                <tr>
                  <th scope="row">Petróleo</th>
                  <td class="num">880</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="pressao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Força sobre área</p>
              <h2>Pressão e seus três tipos</h2>
            </div>
          </header>
          <p>
            A pressão exercida por um fluido sobre uma superfície é a
            <strong>força normal por unidade de área</strong>:
          </p>
          <p class="equation">P = F / A</p>
          <p class="factor__example">Pa = N/m² (SI); dina/cm² (CGS); psi = lbf/in² (inglês).</p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Tipos de pressão.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Definição</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Atmosférica</th>
                  <td>
                    Pressão exercida pelo peso da camada de ar sobre a superfície da Terra. Ao nível
                    do mar, a 0 °C, é igual a 1 atm.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Absoluta</th>
                  <td>Medida em relação ao vácuo ou zero absoluto.</td>
                </tr>
                <tr>
                  <th scope="row">Manométrica</th>
                  <td>
                    Diferença entre a pressão interna de um reservatório e a pressão externa: P<sub
                      >man</sub
                    >
                    = P<sub>int</sub> − P<sub>atm</sub>. Os manômetros registram zero quando abertos
                    à atmosfera.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="equation">1 atm = 760 mmHg = 1,013 × 10⁵ Pa</p>
          <p class="card-note">
            A pressão é maior nos pontos mais profundos, e é justamente a diferença de pressão que
            se aproveita nos manômetros e nos cálculos de coluna de líquido.
          </p>
        </article>

        <article id="medidores" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Medir e calcular</p>
              <h2>Medidores de pressão e teorema de Stevin</h2>
            </div>
          </header>
          <ul class="key-points">
            <li>
              <strong>Barômetro:</strong> uma coluna líquida de altura h, de massa específica ρ, em
              local de gravidade g, exerce na base uma pressão que equilibra a atmosférica: p<sub
                >atm</sub
              >
              = ρgh. Usa-se mercúrio por sua grande massa específica (menores alturas).
            </li>
            <li>
              <strong>Manômetro com tubo em U:</strong> compara a pressão do sistema com a coluna de
              líquido manométrico.
            </li>
            <li>
              <strong>Manômetro de Bourdon:</strong> totalmente mecânico; a articulação e a
              engrenagem em setor transmitem a deformação do tubo à engrenagem central, que
              amplifica o movimento e movimenta o ponteiro.
            </li>
          </ul>

          <h3>Teorema de Stevin</h3>
          <p>
            A pressão total em um ponto de um fluido em repouso é a soma da pressão atmosférica com
            a pressão que a coluna de líquido exerce:
          </p>
          <p class="equation">P = P<sub>atm</sub> + ρgh</p>
          <p class="equation">P₂ = P₁ + ρgh</p>
          <p class="equation">dP/dh = ρg</p>
          <p class="factor__example">
            A taxa de variação da pressão com a profundidade é ρg — linear em um líquido homogêneo,
            o que aparece como reta no gráfico P × h.
          </p>
          <div class="worked-example">
            <h3>Exercício tipo</h3>
            <p>
              Um mergulhador está submerso a uma profundidade h, com P<sub>atm</sub> = 1,0 × 10⁵
              N/m², ρ = 1,0 × 10³ kg/m³ e g = 10 m/s². Sabendo que a pressão da coluna líquida acima
              dele é também igual à pressão atmosférica, determina-se a pressão total e a
              profundidade h.
            </p>
            <p class="factor__example">
              ρgh = 1,0 × 10⁵ → h = 10 m; P<sub>total</sub> = 1,0 × 10⁵ + 1,0 × 10⁵ = 2,0 × 10⁵ Pa.
            </p>
          </div>
        </article>

        <article id="viscosidade" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">A propriedade que governa o escoamento</p>
              <h2>Viscosidade e Lei de Newton</h2>
            </div>
          </header>
          <p>A <strong>tensão de cisalhamento</strong> é a força tangencial por unidade de área:</p>
          <p class="equation">τ = F<sub>t</sub> / A</p>
          <p>
            Com a placa superior acelerada até v₀ e a inferior fixa, forma-se um
            <strong>diagrama de velocidades</strong>: cada camada desliza sobre a adjacente com
            certa velocidade relativa, criando atrito entre camadas. A Lei de Newton da viscosidade
            diz que a tensão é proporcional ao gradiente de velocidade:
          </p>
          <p class="equation">τ = μ · (dv/dy)</p>
          <p class="factor__example">
            τ em N/m² (SI) ou dina/cm² (CGS); μ em N·s/m² (SI) ou dina·s/cm² =
            <strong>poise</strong>
            (CGS). 1 centipoise (cP) = 0,01 poise.
          </p>
          <ul class="key-points">
            <li>
              Quanto maior o coeficiente de viscosidade, mais “grosso” o fluido: mais difícil escoar
              e bombear.
            </li>
            <li>
              Um fluido viscoso adere à superfície sólida em contato, formando uma camada limite.
            </li>
            <li>
              Nos <strong>gases</strong>, a viscosidade está ligada à transferência de impulso pela
              agitação molecular e <strong>aumenta</strong> com a temperatura.
            </li>
            <li>
              Nos <strong>líquidos</strong>, relaciona-se às forças de coesão entre moléculas e
              <strong>diminui</strong> com o aquecimento.
            </li>
            <li>Fatores externos que a afetam: temperatura e pressão.</li>
            <li>Fluidos newtonianos típicos: ar, água, óleo — a grande maioria.</li>
          </ul>
          <p class="card-note">
            <strong>Reologia</strong> (do grego <em>rheos</em>, escoamento, e <em>logos</em>,
            conhecimento) é o estudo do escoamento e da deformação do material quando submetido a
            tensão, incluindo elasticidade, viscosidade e plasticidade.
          </p>
        </article>

        <article id="reologia" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Nem todo fluido obedece a Newton</p>
              <h2>Classificação reológica</h2>
            </div>
          </header>
          <p>
            Quanto à deformação, os materiais podem ser <strong>reversíveis ou elásticos</strong>
            (readquirem a forma inicial após retirar a força) e
            <strong>irreversíveis ou plásticos</strong> (não readquirem). Muitos apresentam
            comportamento intermediário — os <strong>viscoelásticos</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Classificação dos fluidos não newtonianos.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Classe</th>
                  <th scope="col">Comportamento</th>
                  <th scope="col">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Pseudoplásticos</th>
                  <td>
                    Sem tensão inicial. Em repouso as moléculas estão desordenadas; sob cisalhamento
                    orientam-se na direção da força, e quanto maior a força, menor a viscosidade
                    aparente.
                  </td>
                  <td>Polpa de frutas, caldos de fermentação, melaço de cana.</td>
                </tr>
                <tr>
                  <th scope="row">Dilatantes</th>
                  <td>
                    Sem tensão inicial. A viscosidade aparente <em>aumenta</em> com a tensão: o
                    líquido intersticial não preenche os espaços criados pelo aumento de volume e as
                    partículas entram em contato direto.
                  </td>
                  <td>
                    Suspensões de amido, soluções de farinha de milho e açúcar, silicato de potássio
                    e areia.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Plásticos de Bingham</th>
                  <td>
                    Precisam de tensão inicial para escoar e, a partir dela, apresentam relação
                    linear entre tensão e taxa de deformação.
                  </td>
                  <td>
                    Fluidos de perfuração de poços de petróleo; algumas suspensões de granulares.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Herschel-Bulkley</th>
                  <td>
                    Bingham generalizado: exige tensão inicial, mas a relação tensão × taxa de
                    deformação <strong>não é linear</strong>.
                  </td>
                  <td>Sangue, iogurte, purê de tomate.</td>
                </tr>
                <tr>
                  <th scope="row">Tixotrópicos</th>
                  <td>
                    Dependentes do tempo: a viscosidade <strong>diminui</strong> com o tempo de
                    aplicação da tensão e volta a aumentar quando ela cessa.
                  </td>
                  <td>
                    Suspensões concentradas, emulsões, soluções proteicas, petróleo cru, tintas,
                    ketchup.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Reopéticos</th>
                  <td>
                    Dependentes do tempo, com comportamento inverso: a viscosidade
                    <strong>aumenta</strong> com o tempo de aplicação da tensão e retorna à inicial
                    quando ela cessa.
                  </td>
                  <td>Argila bentonita.</td>
                </tr>
                <tr>
                  <th scope="row">Viscoelásticos</th>
                  <td>
                    Propriedades elásticas e viscosas acopladas: deformam-se sob cisalhamento e,
                    quando ele cessa, recuperam parte da deformação.
                  </td>
                  <td>
                    Massas de farinha de trigo, gelatinas, queijos, líquidos poliméricos, glicerina,
                    plasma, biopolímeros, ácido hialurônico, saliva, goma xantana.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="aplicacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">Por que o farmacêutico estuda isso</p>
              <h2>Reologia aplicada a formulações</h2>
            </div>
          </header>
          <p>
            No desenvolvimento de formulações, as medições reológicas caracterizam a facilidade com
            que o material pode ser:
          </p>
          <ul class="key-points">
            <li>Despejado em um frasco.</li>
            <li>Apertado em um tubo.</li>
            <li>Manter a forma do produto.</li>
            <li>Esfregado sobre a pele.</li>
            <li>Bombeado para os equipamentos.</li>
          </ul>
          <p>
            Espera-se que os produtos mantenham suas propriedades intrínsecas e de escoamento
            durante todo o tempo de prateleira. Aplicações clássicas de viscosidade: lubrificação,
            sangue, cosméticos e plásticos — um creme hidratante, por exemplo, precisa aderir à
            superfície formando uma camada limite.
          </p>
          <p class="card-note">
            <strong>Consequência de projeto:</strong> uma suspensão, emulsão ou pomada não
            newtoniana <em>não</em> pode ser dimensionada com um único valor de μ — o valor muda com
            a condição de escoamento dentro do equipamento, do bombeamento ao envase.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Fluido: deforma-se continuamente sob tensão tangencial; sólido deforma elasticamente.
            </li>
            <li>
              ρ = m/V; d é adimensional; γ = G/V; c<sub>p,água</sub> = 1 cal/(g·K) = 4,18 J/(g·°C).
            </li>
            <li>
              P = F/A; P<sub>man</sub> = P<sub>int</sub> − P<sub>atm</sub>; 1 atm = 760 mmHg =
              1,013×10⁵ Pa.
            </li>
            <li>Stevin: P = P<sub>atm</sub> + ρgh; dP/dh = ρg.</li>
            <li>Lei de Newton: τ = μ dv/dy; poise = dina·s/cm²; 1 cP = 0,01 poise.</li>
            <li>Gases: μ aumenta com T; líquidos: μ diminui com T.</li>
            <li>
              Pseudoplástico afina; dilatante engrossa; Bingham e Herschel-Bulkley exigem tensão
              inicial.
            </li>
            <li>Tixotrópico afina com o tempo; reopético engrossa com o tempo.</li>
          </ul>
          <p class="study-note__source">
            Base: aula “Propriedades dos Fluidos” (Operações Unitárias, Profa. Dra. Joelise
            Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/conceitos">
            <span>Anterior</span>
            ← Conceitos básicos
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/solidos">
            <span>Próximo</span>
            Sólidos particulados →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
