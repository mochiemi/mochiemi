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
        <span>Secagem e liofilização</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Secagem e liofilização</h1>
        <p class="intro__lead">
          A operação unitária mais utilizada na produção de medicamentos: psicrometria, umidade do
          sólido, curva e taxa de secagem, tipos de secadores — e a liofilização, que troca a
          evaporação pela sublimação.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 15 — Secagem e liofilização</span>
          <span class="intro__chip">8 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#psicrometria">Psicrometria</a>
        <a href="#umidade">Umidade do sólido</a>
        <a href="#teoria">Teoria da secagem</a>
        <a href="#curva">Curva e taxa</a>
        <a href="#secadores">Secadores</a>
        <a href="#liofilizacao">Liofilização</a>
        <a href="#produto">Produto final</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é secagem</h2>
            </div>
          </header>
          <p>
            Secagem é a <strong>remoção térmica de substâncias voláteis</strong> — a
            <em>umidade</em> — a partir de uma mistura, para produzir um sólido. A definição
            <strong>exclui</strong> a concentração de solução ou lama por evaporação e a retirada
            mecânica de água por prensagem, filtração ou centrifugação.
          </p>
          <p>
            Para a secagem ocorrer, a umidade precisa receber calor das redondezas, evaporar e ser
            retirada por um <strong>gás de arraste</strong> — normalmente ar seco. Em grande parte
            das aplicações a umidade é água.
          </p>
          <p>
            Ocorrem, portanto, <strong>dois processos simultâneos</strong>:
            <strong>transferência de calor</strong> e <strong>transferência de massa</strong> na
            forma de vapor ou líquido.
          </p>

          <h3>Finalidades</h3>
          <ul class="key-points">
            <li>É a operação unitária mais utilizada na produção de medicamentos.</li>
            <li>Reduzir tamanho e peso, diminuindo custo de transporte e armazenagem.</li>
            <li>Facilitar a mistura e a moagem das substâncias.</li>
            <li>Melhorar a conservação, reduzindo o crescimento bacteriano e fúngico.</li>
            <li>
              Dar maior estabilidade ao produto final, por diminuir a
              <strong>atividade de água</strong>.
            </li>
          </ul>
        </article>

        <article id="psicrometria" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">O ar de secagem</p>
              <h2>Psicrometria e carta psicrométrica</h2>
            </div>
          </header>
          <p>
            <strong>Psicrometria</strong> é o estudo das misturas de ar e vapor d'água — o ar úmido
            — e das relações entre temperatura e umidade do ar, fundamentais para a secagem.
          </p>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Bulbo seco e bulbo úmido</h3>
              <p>
                <strong>TBS</strong>: temperatura medida com termômetro comum. <strong>TBU</strong>:
                temperatura medida com termômetro cujo bulbo está coberto por gaze úmida
                (resfriamento evaporativo).
              </p>
              <p>
                A redução da TBU depende do teor de umidade do ar: quanto menor a umidade, maior o
                abaixamento. A diferença entre TBS e TBU fornece a
                <strong>umidade relativa</strong> pela carta psicrométrica.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Umidade absoluta e relativa</h3>
              <p><strong>Umidade absoluta</strong>: massa de vapor de água em 1 kg de ar seco.</p>
              <p>
                <strong>Umidade relativa</strong>: razão entre a quantidade de umidade do ar e a
                quantidade máxima que ele pode conter na mesma temperatura (pressão parcial de vapor
                ÷ pressão de vapor × 100).
              </p>
            </section>
          </div>

          <p>
            A <strong>carta psicrométrica</strong> é o diagrama que simplifica o estudo das
            propriedades do ar e permite responder, por exemplo: qual a umidade relativa e absoluta
            para TBS = 16 °C e TBU = 12 °C; qual a TBU de um ar a 66 °C com 7% de UR; ou quanta
            umidade pode ser removida de 100 kg de ar a 27 °C e 50% de UR.
          </p>

          <h3>Instrumentos</h3>
          <ul class="key-points">
            <li>
              <strong>Psicrômetro:</strong> dois termômetros, um de bulbo seco e um de bulbo úmido.
            </li>
            <li>
              <strong>Higrômetro:</strong> usa materiais cujas propriedades mudam com a umidade
              relativa. O mecânico usa cabelo, fibra de madeira e plásticos que expandem ou
              contraem; o elétrico mede a variação de resistência elétrica de materiais absorventes.
            </li>
          </ul>

          <h3>Modos de transferência de calor na secagem</h3>
          <p>
            <strong>Condução</strong>, <strong>convecção</strong> e <strong>radiação</strong> — esta
            última é o fluxo entre duas superfícies por ondas eletromagnéticas (infravermelho).
          </p>
        </article>

        <article id="umidade" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">Quanto de água há no sólido</p>
              <h2>Umidade do sólido</h2>
            </div>
          </header>
          <p>
            A umidade <strong>em base seca</strong> (teor de umidade, X) é a razão entre a massa de
            umidade e a massa de material seco; a umidade <strong>em base úmida</strong>
            (X<sub>bu</sub>) relaciona a massa de umidade com a massa de material úmido.
          </p>
          <p class="equation">X = (M<sub>u</sub> − M<sub>s</sub>) / M<sub>s</sub></p>
          <p class="equation">X = X<sub>bu</sub> / (1 − X<sub>bu</sub>)</p>
          <div class="worked-example">
            <h3>Exemplo numérico</h3>
            <p>
              Se 5 g de sólido são secos até peso constante de 3 g, o teor de umidade em base seca é
              X = (5 − 3)/3 = 0,667 — ou <strong>66,7%</strong>.
            </p>
            <p class="factor__example">
              Atenção: numerador e denominador mudam a cada instante da secagem — a massa total
              considerada é a do instante, não a do início.
            </p>
          </div>

          <h3>Umidade de equilíbrio e umidade ligada</h3>
          <ul class="key-points">
            <li>
              A umidade exerce uma <strong>pressão de vapor</strong> que depende da natureza da
              umidade, da natureza do sólido (retenção) e da temperatura.
            </li>
            <li>
              Em contato com gás insaturado, o sólido perde umidade até que a pressão de vapor da
              umidade se iguale à pressão parcial do vapor no gás: é a
              <strong>umidade de equilíbrio</strong>.
            </li>
            <li>
              Expor o sólido a esse ar por tempo indefinido não reduz mais a umidade — só ar mais
              seco (menor UR) ou maior temperatura conseguem.
            </li>
            <li>
              <strong>Ligada:</strong> retida em capilares, dissolvida nas estruturas celulares, em
              solução com o sólido ou adsorvida física/quimicamente na superfície.
            </li>
            <li>
              <strong>Não ligada:</strong> no material higroscópico, é o excesso além do equilíbrio
              correspondente à saturação; toda a umidade de um material não higroscópico é não
              ligada.
            </li>
          </ul>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Granular ou cristalino</h3>
              <p>
                Areia, minerais moídos, cristais não higroscópicos, sulfato de cálcio, óxido de
                zinco e de magnésio (geralmente inorgânicos). Há espaço de poros reconhecível, a
                umidade ligada é desprezível e o meio <strong>não encolhe</strong> durante a
                secagem.
              </p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Amorfo</h3>
              <p>
                Amido, caseína, levedura, materiais inorgânicos gelatinosos (hidróxido de alumínio).
                Grande quantidade de líquido ligado: secagem difícil e demorada, com
                <strong>encolhimento</strong> nos estágios iniciais. Exigem temperaturas baixas,
                pressão reduzida e ar o mais seco possível.
              </p>
            </section>
          </div>
        </article>

        <article id="teoria" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Mecanismos</p>
              <h2>Teoria da secagem: calor e massa</h2>
            </div>
          </header>
          <p>A taxa de secagem está ligada à taxa de transferência de calor:</p>
          <p class="equation">dW/dθ = q / λ</p>
          <p>E a taxa de difusão da umidade para a corrente de ar é:</p>
          <p class="equation">dW/dθ = k′ · A · (H<sub>s</sub> − H<sub>g</sub>)</p>
          <p class="factor__example">
            q = taxa total de transferência de calor; λ = calor latente de vaporização da água; k′ =
            coeficiente de transferência de massa; A = área da superfície de evaporação; H<sub
              >s</sub
            >
            = umidade absoluta na superfície; H<sub>g</sub> = umidade absoluta do ar após a
            operação.
          </p>
          <p>
            Após um período inicial de ajustamento, as duas taxas se igualam e as equações podem ser
            combinadas; se q for a soma das parcelas de convecção (q<sub>c</sub>), radiação
            (q<sub>r</sub>) e condução (q<sub>k</sub>), obtém-se a expressão completa do processo.
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Transferência externa</h3>
              <p>
                Depende das condições externas ao sólido: temperatura, umidade e vazão do ar, área
                de exposição e pressão. A secagem da superfície é controlada pela difusão do vapor
                através da película de ar em contato com a superfície.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Transferência interna</h3>
              <p>
                Depende da natureza física do sólido, da temperatura e da umidade do sólido. O
                gradiente de temperatura faz a umidade migrar do interior para a superfície por
                difusão, escoamento capilar, pressão interna por contração e, em secadores
                indiretos, por vaporização e recondensação sucessivas.
              </p>
            </section>
          </div>

          <h3>Fatores que interferem na velocidade de secagem</h3>
          <ul class="key-points">
            <li>Tipo de sólido.</li>
            <li>Natureza e teor de umidade.</li>
            <li>Área de contato (granulometria e contato).</li>
            <li>Umidade relativa do ar.</li>
            <li>Temperatura e pressão.</li>
            <li>Modos de transferência de calor e massa.</li>
            <li>Turbulência e retirada do ar úmido.</li>
          </ul>
        </article>

        <article id="curva" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Quanto tempo secar</p>
              <h2>Curva de secagem e taxa</h2>
            </div>
          </header>
          <p>
            A taxa de secagem de uma amostra é determinada em escala de laboratório e depois
            reproduzida no secador industrial — é assim que se responde se um lote precisa de 8 ou
            12 horas. O comportamento é caracterizado pela medida da umidade em função do tempo
            (<strong>curva da perda de massa</strong>), obtida em condições constantes de
            velocidade, direção, temperatura e umidade do ar.
          </p>

          <h3>Períodos do processo</h3>
          <ol class="steps">
            <li><strong>Período de ajuste</strong> entre ar e sólido (A).</li>
            <li>
              <strong>Taxa constante</strong> (B), até o conteúdo crítico, com a temperatura do
              sólido igual à de bulbo úmido.
            </li>
            <li>
              <strong>Taxa decrescente</strong> (C): surgem zonas secas na superfície e a
              temperatura aumenta.
            </li>
            <li>
              <strong>Taxa decrescente acentuada</strong> (D), regida pela difusão interna de massa.
            </li>
            <li>
              <strong>Evaporação próxima de zero</strong> — equilíbrio, tempo de secagem tendendo ao
              infinito.
            </li>
            <li>Após E, continuar secando é desperdício de tempo e energia.</li>
          </ol>
          <p class="card-note">
            A curva de perda de massa (teor de umidade × tempo) pode ser comparada à curva de taxa
            de secagem quando o conteúdo de umidade é representado na ordem inversa, com os valores
            mais elevados à esquerda.
          </p>
        </article>

        <article id="secadores" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Equipamentos</p>
              <h2>Tipos de secadores</h2>
            </div>
          </header>
          <p>
            A classificação pode seguir o processo de transferência de calor (condução, convecção,
            radiação) e as necessidades energéticas; a forma do material e seu manuseio (sólido,
            líquido, lama ou pasta; com ou sem agitação); ou o tipo de operação (contínua ou
            descontínua).
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Secadores agrupados pela forma de manuseio do material.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Grupo</th>
                  <th scope="col">Equipamento</th>
                  <th scope="col">Características</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" rowspan="2">Leito estático</th>
                  <td>Bandejas</td>
                  <td>
                    As partículas não se movimentam. Muito usado na indústria farmacêutica, em
                    processo descontínuo (por lote), para matérias-primas e semiacabados; fácil
                    manuseio.
                  </td>
                </tr>
                <tr>
                  <td>Esteira</td>
                  <td>
                    Processo contínuo; pode operar a temperatura única ou com zonas sequenciais,
                    permitindo controle preciso de temperatura, umidade do ar e fluxo.
                  </td>
                </tr>
                <tr>
                  <th scope="row" rowspan="4">Leito móvel</th>
                  <td>Bandejas agitadas</td>
                  <td>
                    Prateleiras anulares giratórias em pilha vertical (0,1 a 1,0 rpm); ar aquecido
                    circula com ventoinhas; material transferido de uma prateleira a outra;
                    contínuo.
                  </td>
                </tr>
                <tr>
                  <td>Rotativo</td>
                  <td>
                    Alta produtividade com alta umidade e fluxo livre; contínuo; aquecimento por
                    vapor, gás ou óleo; tambor rotativo e palhetas levantam e agitam o produto.
                  </td>
                </tr>
                <tr>
                  <td>Tambor à vácuo</td>
                  <td>
                    Uma das mais elevadas taxas de secagem da indústria; para pastas sensíveis ao
                    calor; descontínuo.
                  </td>
                </tr>
                <tr>
                  <td>Torre</td>
                  <td>
                    Indústria de grãos: maior tempo de exposição a um baixo volume de ar, secagem
                    mais lenta com menos estresse térmico e produto mais uniforme.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Leito fluidizado</th>
                  <td>Leito fluidizado</td>
                  <td>
                    As partículas são suspensas em corrente ascendente de gás, com melhor
                    transferência de calor e massa que leitos estáticos ou móveis. Pode ser
                    descontínuo ou contínuo, vertical ou horizontal.
                  </td>
                </tr>
                <tr>
                  <th scope="row" rowspan="2">Pneumáticos</th>
                  <td>Spray dryer</td>
                  <td>
                    Para soluções, lamas e pastas finas; contínuo; produtos sensíveis ao calor pelo
                    tempo de residência reduzido (leite em pó); partículas esféricas. Atomização
                    pneumática (líquidos viscosos), por pressão (até 7000 psi) ou por disco
                    giratório (3000 a 50 000 rpm).
                  </td>
                </tr>
                <tr>
                  <td>Instantâneo (flash)</td>
                  <td>
                    Secagem em cerca de 10 segundos; a remoção da água ligada é difícil; a linha
                    vertical combina secagem e transporte.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Leito fluidizado em três estágios</h3>
          <ul class="key-points">
            <li>Gás a baixa velocidade não movimenta o leito (a).</li>
            <li>
              Aumentando a velocidade, o leito se expande até o
              <strong>ponto mínimo de fluidização</strong> (b).
            </li>
            <li>Acima dele, as partículas adquirem movimento e se destacam umas das outras (c).</li>
            <li>
              O leito passa a se comportar como líquido: superfície horizontal e uniformidade de
              propriedades.
            </li>
          </ul>
          <p class="card-note">
            Métodos especializados: <strong>liofilizadores</strong> e
            <strong>secagem por micro-ondas</strong>, em que a energia é convertida em calor interno
            por interação direta com o material.
          </p>
        </article>

        <article id="liofilizacao" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">07</span>
            <div>
              <p class="card-heading__eyebrow">Desidratação a frio</p>
              <h2>Liofilização</h2>
            </div>
          </header>
          <p>
            Liofilização, criossecagem ou <em>freeze-drying</em> é o processo de secagem em
            condições de pressão e temperatura tais que a água,
            <strong>previamente congelada</strong>, passa do estado sólido diretamente para o gasoso
            — <strong>sublimação</strong>.
          </p>
          <p>
            É o mais nobre processo de conservação de produtos orgânicos, porque combina os dois
            métodos mais confiáveis de conservação de material biológico:
            <strong>resfriamento e secagem</strong>. O produto é congelado abaixo de −20 °C e
            submetido a alto vácuo.
          </p>

          <h3>Etapas</h3>
          <ol class="steps">
            <li>Preparo da matéria-prima.</li>
            <li>Congelamento.</li>
            <li>Sublimação — o gelo vira vapor, com calor fornecido por fonte externa.</li>
            <li>Embalagem e armazenamento/distribuição.</li>
          </ol>

          <h3>Congelamento: rápido ou lento</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Velocidade lenta</h3>
              <p>Poucos núcleos de cristais se formam; eles crescem devagar e tornam-se grandes.</p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Velocidade alta</h3>
              <p>
                Número muito grande de cristais pequenos, que
                <strong>não deformam as células</strong> — preserva a forma original.
              </p>
            </section>
          </div>
          <p>
            A velocidade ótima deve ser determinada experimentalmente e depende do tipo de produto e
            do processo de sublimação empregado. A maior parte da energia gasta está na
            <strong>refrigeração</strong>, e o custo é minimizado pela eficiência do
            <strong>condensador</strong>.
          </p>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Tipos de liofilização.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Método</th>
                  <th scope="col">Como funciona</th>
                  <th scope="col">Quando usar</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Tubos múltiplos (manifold)</th>
                  <td>
                    Frascos ou ampolas conectados a suportes individuais em um eixo central;
                    amostras congeladas formando casca (<em>shell method</em>) e submetidas a vácuo;
                    a temperatura ambiente fornece o calor.
                  </td>
                  <td>Método mais utilizado; volumes pequenos.</td>
                </tr>
                <tr>
                  <th scope="row">Batelada</th>
                  <td>
                    Sistema de bandejas em vez do eixo central, com elementos de aquecimento; há
                    mecanismo de fechamento dos frascos antes do contato com o ar.
                  </td>
                  <td>Grande número de recipientes de tamanho similar (frascos de soro).</td>
                </tr>
                <tr>
                  <th scope="row">Bulk (nas próprias bandejas)</th>
                  <td>
                    Amostra vertida em bandejas especiais, congelada e secada no liofilizador; não
                    pode ser fechada dentro do equipamento.
                  </td>
                  <td>
                    Volumes maiores de uma mesma amostra — atenção: a exposição ao ar antes do
                    envase afeta a vida de prateleira.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Eficiência e balanço</h3>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Vantagens</h3>
              <ul class="comparison-list">
                <li>Baixa temperatura de trabalho.</li>
                <li>Reduzida perda de constituintes voláteis.</li>
                <li>Reconstituição rápida (estrutura esponjosa).</li>
                <li>Inibe microrganismos e reações enzimáticas — produto de melhor qualidade.</li>
              </ul>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Desvantagens</h3>
              <ul class="comparison-list">
                <li>Mais lento que a desidratação convencional.</li>
                <li>Mais caro — 5 a 10 vezes mais dispendioso.</li>
                <li>Investimento inicial maior.</li>
                <li>Embalagem precisa ser impermeável a O₂ e vapor de água.</li>
              </ul>
            </section>
          </div>
          <p>
            Fatores que afetam a eficiência: tamanho, área superficial e espessura da amostra;
            temperatura; concentração do soluto; e fatores do equipamento (vácuo).
          </p>
        </article>

        <article id="produto" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">08</span>
            <div>
              <p class="card-heading__eyebrow">Resultado</p>
              <h2>Produto final e aplicações</h2>
            </div>
          </header>
          <p>
            A liofilização resulta em um produto de
            <strong>estrutura porosa, livre de umidade</strong>
            e capaz de ser reconstituído pela simples adição de água — o objetivo é remover água
            para permitir armazenamento à temperatura ambiente por meses e reconstituir o produto às
            condições originais antes do uso.
          </p>
          <p>
            A estabilidade depende de três condições: <strong>ausência de umidade</strong>,
            <strong>ausência de oxigênio</strong> e <strong>temperatura</strong>. Os produtos
            liofilizados não sofrem alterações de tamanho, textura, cor, sabor, aroma, teor de
            vitaminas, sais minerais e proteínas e, conservados adequadamente, resistem intactos por
            muitos anos — a legislação brasileira permite <strong>dois anos</strong> de validade.
          </p>
          <h3>Aplicações farmacêuticas</h3>
          <ul class="key-points">
            <li>Soros, vacinas, enzimas e hormônios.</li>
            <li>Vitaminas e antibióticos.</li>
            <li>Células, vírus, leveduras e derivados sanguíneos.</li>
          </ul>
          <p class="card-note">
            <strong>Secagem × liofilização:</strong> a secagem remove a umidade por evaporação, com
            calor; a liofilização congela a água e a remove por sublimação, sob vácuo — por isso
            preserva melhor termolábeis e voláteis, ao custo de tempo e energia.
          </p>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Secagem = remoção térmica de umidade para produzir sólido; calor + massa simultâneos.
            </li>
            <li>Psicrometria: TBS, TBU, umidade absoluta e relativa; carta psicrométrica.</li>
            <li>
              X (base seca) = (M<sub>u</sub> − M<sub>s</sub>)/M<sub>s</sub>; X = X<sub>bu</sub>/(1 −
              X<sub>bu</sub>).
            </li>
            <li>
              Umidade de equilíbrio = pressão de vapor do sólido igual à pressão parcial do ar.
            </li>
            <li>Períodos: ajuste → taxa constante → decrescente → difusão interna → equilíbrio.</li>
            <li>
              Leito estático, móvel, fluidizado e pneumático; spray dryer para soluções e lamas.
            </li>
            <li>Liofilização: congelar (&lt; −20 °C) + alto vácuo → sublimação.</li>
            <li>Congelamento rápido → cristais pequenos → preserva a célula.</li>
            <li>
              Liofilizado: poroso, reconstituível, validade de 2 anos pela legislação brasileira.
            </li>
          </ul>
          <p class="study-note__source">
            Base: aula “Secagem e Liofilização” (Operações Unitárias, Profa. Dra. Joelise Angelotti
            — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/extracao">
            <span>Anterior</span>
            ← Extração líquido-líquido
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes">
            <span>Voltar ao índice</span>
            Operações Unitárias: todos os tópicos →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
