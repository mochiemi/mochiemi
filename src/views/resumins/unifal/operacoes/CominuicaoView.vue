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
        <span>Fragmentação</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Fragmentação de sólidos</h1>
        <p class="intro__lead">
          Cominuição, moagem ou redução de tamanho: por que a indústria farmacêutica quebra sólidos,
          quais esforços mecânicos produzem essa quebra e como escolher o moinho certo para cada
          material.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 4 — Moagem</span>
          <span class="intro__chip">6 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#importancia">Importância</a>
        <a href="#mecanismos">Mecanismos</a>
        <a href="#equipamentos">Equipamentos</a>
        <a href="#selecao">Seleção</a>
        <a href="#fatores">Fatores industriais</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é fragmentação</h2>
            </div>
          </header>
          <p>
            <strong>Fragmentação de sólidos</strong> — também chamada redução de tamanho, moagem ou
            cominuição — é a <strong>quebra mecânica de sólidos em partículas menores</strong>, sem
            mudar o seu estado de agregação. É uma operação unitária que reduz corpos a partículas
            ou fragmentos de pequenas dimensões usando meios adequados à natureza da substância.
          </p>
          <p>
            O mesmo grão que chega ao moinho sai como farinha: trigo vira farinha de trigo, milho
            vira fubá, soja vira farinha de soja. Nada de química muda — muda apenas a
            <strong>geometria</strong> do material e, com ela, toda uma cadeia de propriedades (área
            superficial, escoamento, dissolução, mistura).
          </p>
          <p class="card-note">
            <strong>Cuidado com a confusão clássica:</strong> cominuição não altera o estado de
            agregação — se as partículas voltarem a se unir por pressão ou umidade, isso é
            <em>aglomeração</em>, outra operação. Moer é separar, não juntar.
          </p>
        </article>

        <article id="importancia" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Por que moer</p>
              <h2>Importância e aplicações</h2>
            </div>
          </header>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Razões gerais</h3>
              <ul class="comparison-list">
                <li>Facilitar a extração de um constituinte desejado.</li>
                <li>Obedecer a um requerimento específico do produto.</li>
                <li>Aumentar a superfície do sólido.</li>
                <li>Obter misturas mais homogêneas.</li>
                <li>Reduzir o tempo de secagem.</li>
                <li>Aumentar a velocidade de extração de um soluto pelo solvente.</li>
                <li>Reduzir o tempo de outras operações do processo.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Por que isso importa na farmácia</h3>
              <ul class="comparison-list">
                <li>
                  Só substâncias com dada granulometria podem ser usadas na produção de
                  medicamentos.
                </li>
                <li>
                  A maioria dos produtos farmacêuticos precisa ser moída em algum estágio da
                  produção.
                </li>
                <li>Busca-se uma distribuição de tamanhos ou uma área superficial específica.</li>
                <li>
                  Partículas menores têm mais área de contato sólido–solvente, o que altera a
                  eficiência terapêutica.
                </li>
              </ul>
            </section>
          </div>

          <h3>Aplicações que aparecem na prática</h3>
          <ul class="key-points">
            <li>
              <strong>Especificação de tamanho:</strong> antibióticos, talco, gesso e pigmentos só
              são aceitos dentro de faixas bem definidas.
            </li>
            <li>
              <strong>Aerossóis de inalação:</strong> o tamanho da partícula define a
              <em>posição</em> e a <em>retenção</em> no sistema broncopulmonar — não é um detalhe de
              fabricação, é o próprio mecanismo de ação.
            </li>
            <li>
              <strong>Misturas mais homogêneas:</strong> a moagem promove a mistura íntima de dois
              ou mais sólidos, etapa indispensável na produção de comprimidos. Quanto menor o
              tamanho das partículas, mais uniforme o produto.
            </li>
            <li>
              <strong>Aumento da área superficial:</strong> melhora o rendimento da extração (o
              solvente penetra melhor), reduz o tempo de secagem (o caminho da água até a superfície
              fica menor) e facilita a dissolução.
            </li>
            <li>
              <strong>Eficiência terapêutica:</strong> quanto menor a partícula, maior a atividade e
              a absorção — pós, comprimidos, cápsulas e suspensões devem ser divididos o mais
              finamente possível, o que pode até permitir reduzir a dose administrada.
            </li>
            <li>
              <strong>Reologia e paladar:</strong> o tamanho influencia as características de
              escoamento, a absorção, a textura e o sabor de suspensões orais.
            </li>
          </ul>
          <p class="card-note">
            Existe um limite prático: moer demais pode aglomerar o pó, gerar calor indesejado e
            piorar o escoamento. A especificação de granulometria existe justamente para equilibrar
            esses efeitos.
          </p>
        </article>

        <article id="mecanismos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Como o sólido se rompe</p>
              <h2>Mecanismos de fragmentação</h2>
            </div>
          </header>
          <p>
            Um sólido pode sofrer fragmentação por diferentes esforços mecânicos:
            <strong>atrito, corte, impacto, compressão, tração, flexão e torção</strong>. Nos
            processos industriais, porém, três esforços dominam: <strong>compressão</strong>,
            <strong>cisalhamento</strong> e <strong>impacto</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Esforços mecânicos, equipamentos e o que cada mecanismo produz.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Mecanismo</th>
                  <th scope="col">Como age</th>
                  <th scope="col">Indicado para</th>
                  <th scope="col">Exemplos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Compressão</th>
                  <td>
                    Tensão entre duas superfícies sólidas — do moinho ou de duas partículas
                    adjacentes — que podem se mover frontal ou tangencialmente.
                  </td>
                  <td>Ruptura grosseira de produtos duros, com poucos finos.</td>
                  <td>Britador de mandíbulas; peça rolante pesada que esmaga.</td>
                </tr>
                <tr>
                  <th scope="row">Impacto</th>
                  <td>
                    Tensão por choque com partes do moinho ou por colisão entre partículas, pela
                    variação de energia cinética relativa.
                  </td>
                  <td>Produtos grosseiros, médios ou finos, conforme a energia.</td>
                  <td>Moinhos de martelos, de barras, micronizadores, energia fluida.</td>
                </tr>
                <tr>
                  <th scope="row">Cisalhamento / atrito</th>
                  <td>
                    Tensão entre duas ou mais superfícies por força cortante; uma superfície se move
                    e a outra pode estar imóvel.
                  </td>
                  <td>Materiais macios, não abrasivos e fibrosos.</td>
                  <td>Moinhos de bolas, de facas, de discos, coloidais, ultracentrífuga.</td>
                </tr>
                <tr>
                  <th scope="row">Corte</th>
                  <td>Tensão entre superfícies cortantes, geralmente uma fixa e outra móvel.</td>
                  <td>Materiais fibrosos.</td>
                  <td>Moinhos de facas.</td>
                </tr>
                <tr>
                  <th scope="row">Compressão + atrito</th>
                  <td>Pressão vertical em um lado e movimento circular sobre a superfície.</td>
                  <td>Materiais de dureza média em pequena escala.</td>
                  <td>Almofariz e pilão, moinhos de disco.</td>
                </tr>
                <tr>
                  <th scope="row">Tensão em meio circundante</th>
                  <td>
                    Tensão exercida por gás ou líquido com elevados gradientes de cisalhamento.
                  </td>
                  <td>
                    Materiais friáveis de baixa resistência — aglomerados, grumos, torrões, dureza
                    &lt; 3 na escala de Mohr.
                  </td>
                  <td>Agitadores de velocidade elevada, moinhos de energia fluida.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>De que depende a quebra</h3>
          <ul class="key-points">
            <li>Tamanho e formato da partícula.</li>
            <li>Propriedades do material — elasticidade, dureza.</li>
            <li>Temperatura.</li>
            <li>Tipo de tensão aplicada.</li>
          </ul>
          <p>
            O <strong>mecanismo de quebra</strong> descreve a sequência de eventos durante a fratura
            do sólido. Para fragmentar um material é preciso aplicar sobre ele uma força mecânica
            cuja intensidade e forma de aplicação variam com a natureza e o tamanho da partícula.
          </p>
        </article>

        <article id="equipamentos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">A escolha do moinho</p>
              <h2>Equipamentos de fragmentação</h2>
            </div>
          </header>
          <p>
            O critério mais importante de classificação é o
            <strong>tamanho das partículas</strong> na alimentação e no produto:
            <strong>britadores</strong> para fragmentação grosseira e <strong>moinhos</strong> para
            granulometria mais fina. Não existe delimitação precisa — britadores com redução
            apreciável são considerados moinhos, e moinhos operando com sólidos grosseiros se
            confundem com britadores.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Principais equipamentos e sua ação predominante.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Equipamento</th>
                  <th scope="col">Ação</th>
                  <th scope="col">Como funciona</th>
                  <th scope="col">Aplicação</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Martelos</th>
                  <td>Impacto (com corte e atrito)</td>
                  <td>
                    Rotor com martelos periféricos girando em alta velocidade numa carcaça; as
                    saliências das paredes aumentam a superfície de impacto.
                  </td>
                  <td>
                    Materiais frágeis, não abrasivos e fibrosos. Granulometria depende da velocidade
                    (500 a 1800 rpm), do tamanho dos martelos e das aberturas de saída; martelos
                    danificados são substituídos individualmente.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Rolos lisos</th>
                  <td>Compressão (com atrito)</td>
                  <td>
                    Dois rolos pesados de aço, horizontais, girando na mesma velocidade em sentidos
                    opostos; um é movido por polia e o outro gira livre.
                  </td>
                  <td>
                    Controle por comprimento e diâmetro dos rolos, rotação, separação entre eles e
                    superfície. Pequena razão de redução por passe — exige vários pares. Extração de
                    caldo de cana.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Rolos dentados</th>
                  <td>Corte (principal)</td>
                  <td>Rolos corrugados ou dentados, com velocidades diferentes.</td>
                  <td>Materiais de resistência média que devem ser reduzidos a pó fino.</td>
                </tr>
                <tr>
                  <th scope="row">Discos</th>
                  <td>Compressão e atrito</td>
                  <td>
                    Dois discos em eixos horizontais, em sentidos opostos, com aproximação e
                    afastamento consecutivos; a ação centrífuga afasta os fragmentos da zona de
                    moagem.
                  </td>
                  <td>
                    Modelo simples (disco rápido contra prato estacionário) e duplo (dois discos em
                    rotação oposta). Os discos podem ter estrias.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Facas (Wiley)</th>
                  <td>Corte (com impacto)</td>
                  <td>
                    Câmara de pulverização com 4 navalhas no rotor agindo contra 6 montadas nas
                    paredes; tamis na saída com malhas de 0,5, 1,0 ou 2,0 mm.
                  </td>
                  <td>Raízes, folhas, grãos, cascas e outros materiais fibrosos.</td>
                </tr>
                <tr>
                  <th scope="row">Bolas</th>
                  <td>Impacto e atrito</td>
                  <td>
                    Tambor cilíndrico rotativo parcialmente cheio de bolas (30 a 50% do volume),
                    revestido com ferro fundido, aço-manganês, porcelana ou borracha.
                  </td>
                  <td>
                    Bolas de 1 a 10 cm, em geral 10 a 20 vezes o diâmetro da alimentação; carga
                    heterogênea é comum. Produto muito homogêneo, mas a operação pode durar horas ou
                    dias. Na farmácia, carcaça e bolas de porcelana.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Energia fluida (micronização)</th>
                  <td>Impacto entre as próprias partículas</td>
                  <td>
                    Jatos tangenciais de ar comprimido ou vapor (até 500 m/s; 7 kgf/cm²; 250 a 400
                    °C) em tubo fechado; ao atingir a granulometria, a partícula vai à parede e sai.
                  </td>
                  <td>
                    Moagem ultra-fina de antibióticos para suspensões injetáveis, enzimas e
                    corticoides; pós de poucos μm; fluxo contínuo com coleta em ciclone; 2 a 2500
                    kg/h.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Coloidal</th>
                  <td>Cisalhamento (atrito + corte)</td>
                  <td>
                    Rotor cônico móvel e estator fixo, separação da ordem de milímetro ou menos,
                    rotação de 3000 a 15000 rpm; superfícies lisas (discos, cones, cilindros) ou
                    rugosas com sulcos radiais.
                  </td>
                  <td>
                    Partículas coloidais (&lt; 1 μm) a partir de alimentação de cerca de 100 mesh;
                    preparo de emulsões e produção de suspensões.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="card-note">
            <strong>Regra de bolso:</strong> duro e quebradiço → compressão ou impacto; fibroso e
            mole → corte ou cisalhamento; fino e termossensível → energia fluida, que trabalha frio
            e sem contato mecânico.
          </p>
        </article>

        <article id="selecao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Decisão de projeto</p>
              <h2>Como selecionar o equipamento</h2>
            </div>
          </header>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Quanto ao material</h3>
              <ul class="comparison-list">
                <li>Propriedades físicas: dureza, elasticidade, fibrosidade.</li>
                <li>Tamanho.</li>
                <li>Teor de umidade.</li>
                <li>Ponto de fusão.</li>
                <li>Inflamabilidade.</li>
                <li>Termossensibilidade.</li>
                <li>Processamento subsequente.</li>
              </ul>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Quanto à operação</h3>
              <ul class="comparison-list">
                <li>Especificação do tamanho do produto.</li>
                <li>Facilidade de sanitização e esterilização.</li>
                <li>Facilidade de ajustes durante a operação.</li>
                <li>Contaminação do produto fragmentado.</li>
                <li>Capacidade e versatilidade.</li>
                <li>Batelada ou contínuo; a seco ou a úmido.</li>
                <li>Velocidade de alimentação, espaço físico, custo de instalação e manutenção.</li>
              </ul>
            </section>
          </div>

          <h3>Segurança e auxiliares</h3>
          <ul class="key-points">
            <li>
              <strong>Segurança:</strong> toxicidade, risco de explosão, irritabilidade e
              incorporação de dispositivos de segurança.
            </li>
            <li>
              <strong>Equipamentos auxiliares:</strong> coletor de poeira, exaustor de ar, controle
              de temperatura (ar refrigerado, N<sub>2</sub> líquido, gelo seco) e atmosfera inerte
              (N<sub>2</sub>, CO<sub>2</sub>).
            </li>
          </ul>
        </article>

        <article id="fatores" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">O que dá errado na indústria</p>
              <h2>Fatores que afetam a operação industrial</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Fatores de processo e suas consequências.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Fator</th>
                  <th scope="col">Efeito</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Abrasão</th>
                  <td>
                    Desgaste por fricção, dependente do material e do moinho. Um material muito
                    abrasivo pode tornar <strong>antieconômico</strong> certo tipo de moinho;
                    mede-se pelo índice de abrasão.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Umidade</th>
                  <td>
                    Celulose e argila não se reduzem a pó com 1% de umidade, mas entre 2 e 5% a
                    operação é fácil; géis secos em demasia ficam duros e abrasivos, enquanto com
                    50% de umidade mantêm aparência seca e se pulverizam bem; sais hidratados podem
                    liberar água e exigir moagem em etapas para evitar aquecimento excessivo.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Inflamabilidade</th>
                  <td>
                    A cominuição gera muito calor por atrito; substâncias como o enxofre podem
                    explodir dependendo do teor de umidade e do grau de divisão.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Temperatura</th>
                  <td>
                    Degradação térmica e mudanças físicas — tendência à aglomeração e aumento da
                    plasticidade.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Toxicidade</th>
                  <td>
                    Materiais tóxicos devem ser cominuídos em aparelhos fechados, por pessoal
                    treinado e com EPI adequado.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Composição química</th>
                  <td>
                    A natureza do material pode causar corrosão; por isso o aço inoxidável é comum
                    na confecção dos equipamentos.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="card-note">
            Fragmentar é uma operação que <strong>consome energia e gera calor</strong>: quanto
            menor o tamanho final pretendido, maior o gasto energético por massa processada e maior
            o risco de degradar o ativo. Em farmácia, o controle de temperatura durante a moagem é
            tão importante quanto o tamanho obtido.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Definição: quebra mecânica de sólidos em partículas menores <em>sem</em> mudar o
              estado de agregação.
            </li>
            <li>
              Três esforços industriais: compressão, cisalhamento e impacto; atrito, corte, tração,
              flexão e torção também ocorrem.
            </li>
            <li>
              Britadores → fragmentação grosseira; moinhos → granulometria fina; sem fronteira
              precisa.
            </li>
            <li>Martelos: impacto, 500 a 1800 rpm, frágeis e fibrosos.</li>
            <li>Facas (Wiley): 4 navalhas no rotor × 6 na parede, tamis de 0,5/1,0/2,0 mm.</li>
            <li>Bolas: 30 a 50% do volume, esferas de 1 a 10 cm (10 a 20× a alimentação).</li>
            <li>
              Energia fluida: ar a até 500 m/s, 7 kgf/cm², pós de poucos μm, fluxo contínuo com
              ciclone.
            </li>
            <li>Coloidal: 3000 a 15000 rpm, partículas &lt; 1 μm, emulsões e suspensões.</li>
            <li>
              Umidade, abrasão, calor, toxicidade e composição química condicionam a escolha do
              equipamento.
            </li>
          </ul>
          <p class="study-note__source">
            Base: aula “Fragmentação de Sólidos” (Operações Unitárias, Profa. Dra. Joelise Angelotti
            — UNIFAL-MG, Instituto de Química).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/solidos">
            <span>Anterior</span>
            ← Sólidos particulados
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/mistura">
            <span>Próximo</span>
            Agitação e mistura →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
