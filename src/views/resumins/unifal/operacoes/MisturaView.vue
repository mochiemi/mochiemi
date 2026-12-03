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
        <span>Agitação e mistura</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Agitação e mistura</h1>
        <p class="intro__lead">
          Agitar uma fase, misturar duas ou mais: como se mede o grau de mistura, por que pós secos
          nunca ficam totalmente uniformes, quais impulsores existem e como evitar o vórtice que
          arruína a operação.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 4 — Mistura</span>
          <span class="intro__chip">7 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#aplicacoes">Aplicações</a>
        <a href="#indice">Grau de mistura</a>
        <a href="#tipos">Tipos de mistura</a>
        <a href="#solidos">Mistura de sólidos</a>
        <a href="#impulsores">Impulsores</a>
        <a href="#vortice">Vórtice e chicanas</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>Agitação não é mistura</h2>
            </div>
          </header>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Agitação</h3>
              <p>
                Movimento <strong>induzido</strong> de um material, em forma determinada e
                geralmente circulatória, dentro de um recipiente. Pode-se agitar
                <strong>uma única substância homogênea</strong>.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Mistura</h3>
              <p>
                Movimento <strong>aleatório</strong> de <strong>duas ou mais fases</strong>
                inicialmente separadas. Reduz a não uniformidade do fluido, eliminando gradientes de
                concentração, temperatura e outras propriedades.
              </p>
            </section>
          </div>

          <ul class="key-points">
            <li><strong>Homogênea:</strong> gás-gás, líquido-líquido miscível.</li>
            <li><strong>Heterogênea:</strong> sólido-líquido — areia + brita + cimento + água.</li>
            <li>
              O sucesso de muitas operações depende de agitação e mistura efetivas de fluidos ou
              sólidos.
            </li>
            <li>
              A mistura <strong>não tem efeito de conservação</strong>: ela só auxilia o
              processamento ou altera características sensoriais e físicas.
            </li>
          </ul>
          <p class="card-note">
            Operação unitária empregada nas indústrias química, bioquímica, farmacêutica,
            petroquímica e alimentícia — sempre que a não uniformidade do material precisa ser
            reduzida.
          </p>
        </article>

        <article id="aplicacoes" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Para que serve</p>
              <h2>Aplicações da mistura</h2>
            </div>
          </header>
          <ul class="key-points">
            <li>Misturar líquidos miscíveis (água + xarope de glicose).</li>
            <li>Dispersar líquidos imiscíveis — produção de emulsões, como a maionese.</li>
            <li>Misturar dois ou mais sólidos (pós secos).</li>
            <li>Misturar líquidos e sólidos — pastas e suspensões.</li>
            <li>Dispersar gases em líquidos: aeração e carbonatação.</li>
            <li>Auxiliar a transferência de calor por convecção.</li>
            <li>Auxiliar a transferência de massa por convecção.</li>
            <li>Reduzir aglomerados de partículas.</li>
            <li>Acelerar reações químicas.</li>
            <li>Obter materiais com propriedades diferentes da matéria-prima original.</li>
          </ul>
        </article>

        <article id="indice" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Medir para controlar</p>
              <h2>Grau e índice de mistura</h2>
            </div>
          </header>
          <p>
            Fabricantes monitoram a mistura para quatro finalidades: indicar o
            <strong>grau</strong> (extensão) da mistura, indicar <strong>quando</strong> ela
            terminou, verificar a <strong>eficiência do misturador</strong> e determinar o
            <strong>tempo de mistura</strong> do processo.
          </p>
          <p>
            A <strong>mistura ideal</strong> é aquela em que diferentes amostragens apresentam a
            mesma proporção entre os componentes.
          </p>

          <div class="formula">
            <span class="formula__label">M = S<sub>R</sub> / S<sub>ACT</sub></span>
          </div>
          <ul class="key-points">
            <li>
              S<sub>ACT</sub> é o desvio padrão das amostras da mistura em análise; S<sub>R</sub> é
              o de uma mistura aleatória.
            </li>
            <li>
              No início S<sub>ACT</sub> está elevado; mistura-se até igualá-lo a S<sub>R</sub>.
            </li>
            <li>Quando S<sub>R</sub> = S<sub>ACT</sub>, então <strong>M = 1</strong>.</li>
            <li>
              As amostras precisam ser retiradas de <strong>diferentes profundidades</strong> do
              tanque — amostrar só a superfície engana o controle.
            </li>
          </ul>

          <h3>Fatores que influenciam a facilidade de misturar</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Fluidos</h3>
              <ul class="comparison-list">
                <li>Viscosidade.</li>
                <li>Massa específica.</li>
                <li>Relação entre as massas específicas.</li>
                <li>Miscibilidade.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Sólidos</h3>
              <ul class="comparison-list">
                <li>Granulometria e forma.</li>
                <li>Massa específica e relação entre massas específicas.</li>
                <li>Aderência e molhabilidade.</li>
                <li>Coesão e teor de umidade.</li>
                <li>Características de escoamento.</li>
              </ul>
            </section>
          </div>
        </article>

        <article id="tipos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Classificação pelo comportamento</p>
              <h2>Mistura positiva, negativa e neutra</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Comportamento dos componentes durante e após a mistura.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Comportamento</th>
                  <th scope="col">Energia</th>
                  <th scope="col">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Positiva</th>
                  <td>
                    Componentes miscíveis que se misturam espontânea e irreversivelmente, tendendo à
                    mistura perfeita.
                  </td>
                  <td>Não é indispensável; o aporte só encurta o tempo da operação.</td>
                  <td>Líquidos miscíveis, gases.</td>
                </tr>
                <tr>
                  <th scope="row">Negativa</th>
                  <td>
                    Componentes tendem a segregar rapidamente; é preciso energia contínua para
                    manter a dispersão. Mais difícil de formar e de manter que a positiva.
                  </td>
                  <td>Contínua.</td>
                  <td>
                    Suspensão em líquido de baixa viscosidade; componentes que se separam muito
                    devagar, como líquidos muito viscosos.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Neutra</th>
                  <td>Estática em comportamento: não se mistura nem segrega espontaneamente.</td>
                  <td>Necessária para misturar.</td>
                  <td>Pomadas, pastas e unguentos.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Mistura de pastas e de líquidos</h3>
          <ul class="key-points">
            <li>
              <strong>Pastas:</strong> misturadores com dois eixos com pás ou dispositivos que
              arrastam a massa em sentidos opostos, levando porções para a região entre eles.
              Desenvolvem tensões elevadas e exigem paredes espessas — inclui os misturadores
              planetários.
            </li>
            <li>
              <strong>Líquidos:</strong> agitação em tanque cilíndrico por lâminas acopladas a um
              eixo que coincide com o eixo vertical do tanque, ou em misturadores estáticos.
            </li>
          </ul>
        </article>

        <article id="solidos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">O caso mais difícil</p>
              <h2>Mistura de sólidos e de pós secos</h2>
            </div>
          </header>
          <p>
            Ao contrário de líquidos e pastas viscosas,
            <strong>não é possível alcançar uma mistura completamente uniforme</strong> de pós secos
            ou sólidos particulados. Durante a operação, diferenças de propriedade podem causar a
            <strong>segregação</strong> dos ingredientes — materiais semelhantes formam misturas
            mais uniformes.
          </p>
          <ul class="key-points">
            <li>
              O grau de mistura depende do tamanho, da forma e da densidade de cada componente.
            </li>
            <li>Depende também do teor de umidade, das características superficiais e do fluxo.</li>
            <li>E da tendência do material a aglomerar.</li>
            <li>E da eficiência do misturador para aqueles componentes específicos.</li>
          </ul>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Como cada propriedade interfere no grau de mistura de sólidos.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Propriedade</th>
                  <th scope="col">Efeito</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Tamanho das partículas</th>
                  <td>Homogeneidade, resistência mecânica e comportamento reológico.</td>
                </tr>
                <tr>
                  <th scope="row">Forma</th>
                  <td>Fluidez e segregação.</td>
                </tr>
                <tr>
                  <th scope="row">Densidade</th>
                  <td>Forças gravitacionais que agem sobre a partícula.</td>
                </tr>
                <tr>
                  <th scope="row">Coesão</th>
                  <td>Tendência à agregação.</td>
                </tr>
                <tr>
                  <th scope="row">Umidade</th>
                  <td>
                    Partículas de fácil escoamento → mistura a seco; material muito úmido → mistura
                    a úmido.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Escoamento</th>
                  <td>Determina a facilidade de mistura.</td>
                </tr>
                <tr>
                  <th scope="row">Eficiência do misturador</th>
                  <td>Define o tempo necessário e a qualidade final.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Equipamentos para sólidos</h3>
          <ul class="key-points">
            <li>
              Empregam o princípio da <strong>elevação e queda das partículas</strong>, que caem
              distribuindo-se aleatoriamente — com eixos helicoidais ou simplesmente pela rotação da
              vasilha.
            </li>
            <li>
              Usados para grãos, farinhas e misturas pré-prontas (sucos em pó, mistura para bolos e
              sopas).
            </li>
            <li>
              <strong>Misturador de fita:</strong> uma ou mais lâminas finas de metal em forma de
              hélices que giram em direção contrária à do vaso hemisférico fechado.
            </li>
            <li>
              <strong>Rosca vertical:</strong> rosca ou parafuso rotatório vertical dentro de um
              recipiente cônico que gira em torno de um eixo central.
            </li>
          </ul>
        </article>

        <article id="impulsores" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Mistura de líquidos</p>
              <h2>Tanque agitado e impulsores</h2>
            </div>
          </header>
          <p>
            A agitação é geralmente feita em <strong>tanque cilíndrico</strong> pela ação de lâminas
            que giram acopladas a um eixo coincidente com o eixo vertical do tanque. Os componentes
            são: <strong>vaso</strong> com fundo arredondado (evita pontos sem mistura),
            <strong>motor</strong>, <strong>redutor de velocidade</strong>,
            <strong>haste ou impulsor</strong>, placas defletoras (opcionais), termômetro (opcional)
            e <strong>ponto de amostragem</strong>.
          </p>
          <p>
            Impulsores aplicam energia mecânica ao líquido por pás, turbinas e hélices. O rendimento
            depende de criar correntes que atinjam <em>todos</em> os pontos do reservatório com
            turbulência: a ação de mistura ocorre nas regiões afastadas do impulsor, onde as
            correntes se encontram — <strong>o tanque não mistura</strong>, apenas o impulsor.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Tipos de impulsionador e faixas de operação.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Impulsor</th>
                  <th scope="col">Características</th>
                  <th scope="col">Uso típico</th>
                  <th scope="col" class="num">Rotação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Pás</th>
                  <td>
                    Lâminas chatas e largas, cerca de 50 a 75% do diâmetro do tanque; fluxo radial.
                  </td>
                  <td>Misturas simples.</td>
                  <td class="num">20 a 150 rpm</td>
                </tr>
                <tr>
                  <th scope="row">Turbinas</th>
                  <td>
                    Lâminas retas, curvadas, inclinadas ou verticais; diâmetro &lt;&lt; tanque;
                    produzem fluxo radial (pás retas) ou axial (pás inclinadas); altas forças de
                    cisalhamento.
                  </td>
                  <td>
                    Ampla faixa de viscosidade; suspensão de sólidos, dispersão de gases, mistura de
                    imiscíveis, transferência de calor.
                  </td>
                  <td class="num">150 a 400 rpm</td>
                </tr>
                <tr>
                  <th scope="row">Hélices</th>
                  <td>
                    Maior circulação que a turbina, sem fornecer tensão de cisalhamento; ampla faixa
                    de rotações.
                  </td>
                  <td>
                    Fluidos de baixa viscosidade (μ &lt; 50 cP); suspensão de sólidos, mistura de
                    miscíveis, transferência de calor.
                  </td>
                  <td class="num">400 a 1500 rpm</td>
                </tr>
                <tr>
                  <th scope="row">Helicoidal / âncora</th>
                  <td>
                    Lâminas chatas e largas, 50 a 75% do diâmetro do tanque, fluxo radial; baixa
                    velocidade dispensa chicanas.
                  </td>
                  <td>Fluidos muito consistentes.</td>
                  <td class="num">20 a 150 rpm</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Padrões de escoamento</h3>
          <ul class="key-points">
            <li>
              <strong>Longitudinal ou axial</strong> (paralelo ao eixo): é o que mais contribui para
              a mistura, porque faz correntes de locais diferentes se encontrarem.
            </li>
            <li>
              <strong>Rotacional ou tangencial</strong> (tangencial ao eixo): responsável pela
              formação do vórtice e pouco contribui para a mistura.
            </li>
            <li><strong>Radial</strong> (perpendicular ao eixo do agitador).</li>
          </ul>
          <p class="card-note">
            O tipo de fluxo depende do impulsor, das características do fluido, do tamanho e das
            proporções do tanque e da existência de placas defletoras (chicanas).
          </p>

          <h3>Grau de agitação</h3>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Classificação prática do grau de agitação.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Grau</th>
                  <th scope="col">Aparência</th>
                  <th scope="col">Aplicação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Suave</th>
                  <td>Pouca movimentação; mistura não crítica.</td>
                  <td>Tanques de estocagem, alimentação e espera.</td>
                </tr>
                <tr>
                  <th scope="row">Moderado</th>
                  <td>Superfície com grande movimentação, sem redemoinhos.</td>
                  <td>Mistura simples, tanques de ajuste de parâmetros.</td>
                </tr>
                <tr>
                  <th scope="row">Vigoroso</th>
                  <td>Intensa turbulência, rodamoinhos e muitas bolhas.</td>
                  <td>Reatores e operações críticas de mistura e transferência de calor.</td>
                </tr>
                <tr>
                  <th scope="row">Violento</th>
                  <td>Tendência a vórtice, ondas e borbulhas.</td>
                  <td>Reatores de polimerização, operações críticas.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="vortice" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">O inimigo da mistura</p>
              <h2>Vórtice e como evitá-lo</h2>
            </div>
          </header>
          <p>
            O <strong>vórtice</strong> é o redemoinho que se forma pela ação da força centrífuga
            sobre o líquido, em função das forças que agem sob efeito da gravidade. Ele se forma
            quando o fluxo rotacional domina.
          </p>
          <ul class="key-points">
            <li>
              Substâncias deixam de se misturar: não há fluxo longitudinal de um nível a outro.
            </li>
            <li>
              Sólidos podem ser lançados à parede, descer e se acumular embaixo do agitador — em vez
              de mistura, há <strong>concentração</strong> de sólidos.
            </li>
            <li>
              Em altas velocidades o vórtice pode ficar tão grande que o agitador fica descoberto e
              introduz ar (bolhas) no líquido.
            </li>
            <li>Ocorre também oscilação de massa flutuante.</li>
          </ul>

          <h3>Soluções</h3>
          <ol class="steps">
            <li>Descentralizar o agitador.</li>
            <li>Inclinar o agitador em 15° em relação ao centro do tanque.</li>
            <li>Colocar o agitador na horizontal, em tanque largo.</li>
            <li>Usar dificultores (chicanas).</li>
          </ol>
          <p>
            As <strong>chicanas</strong> — inibidores de vórtice — são tiras perpendiculares à
            parede do tanque, geralmente quatro, que interferem no fluxo rotacional sem interferir
            no fluxo radial e axial.
          </p>

          <h3>Escolha do agitador</h3>
          <p>
            A seleção do tipo e do tamanho do misturador depende do <strong>tipo</strong> e da
            <strong>qualidade do produto</strong> e da velocidade necessária para atingir o grau de
            mistura desejado com o <strong>menor consumo de energia</strong>. Os misturadores são
            classificados conforme o material: pós secos e sólidos particulados, líquidos de baixa
            ou média viscosidade, líquidos de alta viscosidade e massas viscoelásticas, e dispersões
            de pós em líquidos.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>Agitação = uma fase; mistura = duas ou mais fases.</li>
            <li>Mistura ideal: amostragens diferentes com a mesma proporção entre componentes.</li>
            <li>
              Índice de mistura M = S<sub>R</sub>/S<sub>ACT</sub>; M = 1 quando S<sub>ACT</sub> =
              S<sub>R</sub>.
            </li>
            <li>Positiva mistura sozinha; negativa segrega; neutra é estática.</li>
            <li>Pós secos nunca ficam totalmente uniformes e podem segregar.</li>
            <li>Pás 20–150 rpm; turbinas 150–400 rpm; hélices 400–1500 rpm.</li>
            <li>
              Hélice: μ &lt; 50 cP, sem cisalhamento; turbina: ampla viscosidade e cisalhamento.
            </li>
            <li>Fluxo axial mistura; rotacional gera vórtice e não mistura.</li>
            <li>
              Chicanas: quatro tiras na parede eliminam o vórtice sem afetar fluxo radial/axial.
            </li>
          </ul>
          <p class="study-note__source">
            Base: aula “Agitação e Mistura” (Operações Unitárias II, Profa. Dra. Joelise Angelotti —
            UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/cominuicao">
            <span>Anterior</span>
            ← Fragmentação de sólidos
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/sedimentacao">
            <span>Próximo</span>
            Sedimentação e centrifugação →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
