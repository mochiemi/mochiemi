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
        <span>Adsorção</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Adsorção</h1>
        <p class="intro__lead">
          Quando moléculas de um fluido se concentram espontaneamente sobre uma superfície sólida:
          quimissorção × fisissorção, o que faz um bom adsorvente, a classificação de poros da IUPAC
          e as isotermas — de Langmuir e Freundlich.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula 14 — Adsorção</span>
          <span class="intro__chip">6 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#conceito">Conceito</a>
        <a href="#quimica-fisica">Química × física</a>
        <a href="#adsorventes">Adsorventes</a>
        <a href="#poros">Porosidade</a>
        <a href="#isotermas">Isotermas</a>
        <a href="#modelos">Langmuir e Freundlich</a>
      </nav>

      <div class="lesson">
        <article id="conceito" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>O que é adsorção</h2>
            </div>
          </header>
          <p>
            <strong>Adsorção</strong> é o fenômeno no qual moléculas presentes em um fluido —
            líquido ou gás —
            <strong>concentram-se espontaneamente sobre uma superfície sólida</strong>. É um
            fenômeno essencialmente de <strong>superfície</strong>, não de volume.
          </p>
          <ul class="key-points">
            <li>
              A substância adsorvida é o <strong>adsorbato</strong>; o sólido finamente dividido é o
              <strong>adsorvente</strong>.
            </li>
            <li>
              A adsorção é afetada pela <strong>temperatura</strong>, pela
              <strong>natureza e concentração do adsorbato</strong>, pela
              <strong>natureza e estado de agregação do adsorvente</strong> e pelo
              <strong>fluido em contato</strong>.
            </li>
            <li>
              Por muito tempo foi aplicada apenas em purificação e separação de produtos de alto
              valor agregado; hoje também é usada no tratamento de resíduos — por exemplo, remoção
              de corantes.
            </li>
          </ul>
          <p class="card-note">
            <strong>Não confunda:</strong> adsorção é a concentração na superfície; absorção é a
            penetração no volume de outra fase. Na disciplina, as duas aparecem como operações
            distintas de transferência de massa.
          </p>
        </article>

        <article id="quimica-fisica" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Classificação</p>
              <h2>Quimissorção × fisissorção</h2>
            </div>
          </header>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Comparação entre adsorção química e física.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Aspecto</th>
                  <th scope="col">Química (quimissorção)</th>
                  <th scope="col">Física (fisissorção)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Ligação</th>
                  <td>
                    Ligações químicas, geralmente covalentes; ocorre efetiva troca de elétrons entre
                    sólido e molécula.
                  </td>
                  <td>
                    Forças de van der Waals, interações iônicas e afinidade — interações de longo
                    alcance, mas fracas; não formam ligações químicas.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Seletividade</th>
                  <td>Específica; empregada na separação de misturas.</td>
                  <td>Princípio da maioria dos processos de purificação e separação.</td>
                </tr>
                <tr>
                  <th scope="row">Energia</th>
                  <td>
                    Considerável, da ordem de uma reação química — ΔH<sub>ads</sub> ≈ −120 kJ/mol
                    (CO em CeO<sub>2</sub>).
                  </td>
                  <td>
                    Baixa, da ordem da entalpia de condensação do adsorbato — ΔH<sub>ads</sub> ≈ −60
                    kJ/mol (água em peneira molecular 4A), com ΔH<sub>cond</sub>(H<sub>2</sub>O) ≈
                    −44 kJ/mol.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Reversibilidade</th>
                  <td>
                    Pode não ser reversível; a molécula pode se dissociar em fragmentos adsorvidos.
                  </td>
                  <td>Reversível (dessorção) e atinge rapidamente o equilíbrio.</td>
                </tr>
                <tr>
                  <th scope="row">Identidade da molécula</th>
                  <td>
                    Pode ser decomposta em virtude das forças de valência dos átomos da superfície —
                    os fragmentos adsorvidos respondem, em parte, pelo efeito catalítico das
                    superfícies sólidas.
                  </td>
                  <td>
                    Retém sua identidade, embora possa ser deformada pelos campos de força da
                    superfície.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="card-note">
            Em ambos os casos, a quantidade adsorvida costuma
            <strong>diminuir com o aumento da temperatura</strong> — e é justamente o aumento de
            temperatura que promove a dessorção (regeneração). Quanto mais favorável a isoterma,
            mais alta a temperatura necessária.
          </p>
        </article>

        <article id="adsorventes" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">O sólido importa</p>
              <h2>Adsorventes industriais</h2>
            </div>
          </header>
          <p>
            Sendo a adsorção um fenômeno de superfície, um adsorvente precisa de
            <strong>grande área superficial específica</strong>, o que implica uma estrutura
            altamente <strong>porosa</strong>. As propriedades adsortivas dependem do tamanho dos
            poros, da distribuição de tamanho e da natureza da superfície sólida.
          </p>
          <ul class="key-points">
            <li>Carvão ativado.</li>
            <li>Sílica-gel.</li>
            <li>Alumina ativada.</li>
            <li>Peneiras moleculares (zeólitas).</li>
          </ul>

          <h3>Características desejáveis</h3>
          <ol class="steps">
            <li>Alta capacidade de adsorção.</li>
            <li>Reversibilidade de adsorção.</li>
            <li>Seletividade.</li>
            <li>Fácil regeneração.</li>
            <li>Baixo custo.</li>
            <li>Insolubilidade.</li>
            <li>Boa resistência mecânica quando usado na forma de pérolas ou pellets.</li>
          </ol>
        </article>

        <article id="poros" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Caracterização</p>
              <h2>Porosidade e classificação de poros</h2>
            </div>
          </header>
          <p>Três parâmetros descrevem a porosidade de um adsorvente:</p>
          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Área e volume</h3>
              <p class="equation">S<sub>esp</sub> = A<sub>total</sub> / m</p>
              <p class="equation">V<sub>poro</sub> = V<sub>total de poros</sub> / m</p>
            </section>
            <section class="concept-panel concept-panel--rose">
              <h3>Porosidade</h3>
              <p class="equation">ε = V<sub>poros</sub> / V<sub>sólido (com poros)</sub> × 100%</p>
              <p>Além do diâmetro médio de poro e de sua distribuição.</p>
            </section>
          </div>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Classificação de tamanho de poros pela IUPAC.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Classe</th>
                  <th scope="col" class="num">Diâmetro</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Microporos</th>
                  <td class="num">0 a 2 nm (0 a 20 Å)</td>
                </tr>
                <tr>
                  <th scope="row">Mesoporos</th>
                  <td class="num">2 a 50 nm (20 a 500 Å)</td>
                </tr>
                <tr>
                  <th scope="row">Macroporos</th>
                  <td class="num">50 a 7500 nm (0,05 a 7,5 μm)</td>
                </tr>
                <tr>
                  <th scope="row">Megaporos</th>
                  <td class="num">&gt; 7500 nm (&gt; 7,5 μm)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="isotermas" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Equilíbrio</p>
              <h2>Isotermas de adsorção</h2>
            </div>
          </header>
          <p>
            Uma <strong>isoterma de adsorção</strong> é a relação de equilíbrio entre a concentração
            do componente de interesse na fase fluida e sua concentração no adsorvente, a uma dada
            temperatura.
          </p>
          <ul class="key-points">
            <li>
              Para <strong>gases</strong>, a concentração é dada em % de mols ou em função da
              pressão parcial.
            </li>
            <li>
              Para <strong>líquidos</strong>, é frequentemente expressa em unidade mássica, como
              ppm.
            </li>
            <li>
              A concentração do adsorbato no sólido é dada como massa adsorvida por unidade de massa
              inicial de adsorvente.
            </li>
          </ul>

          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Formas de isoterma e seu significado prático.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Forma</th>
                  <th scope="col">Significado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Linear</th>
                  <td>
                    Passa pela origem; a quantidade adsorvida é proporcional à concentração no
                    fluido.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Convexa (favorável)</th>
                  <td>
                    Elevada adsorção mesmo com baixa concentração da substância no fluido — é o que
                    se quer em separação.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Muito favorável / irreversível</th>
                  <td>
                    A quantidade adsorvida é independente da baixa concentração — útil para remover
                    um componente indesejado.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Côncava (desfavorável)</th>
                  <td>
                    Pouca quantidade é adsorvida; raras, mas estudadas para entender o fenômeno.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        <article id="modelos" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">Modelagem</p>
              <h2>Langmuir e Freundlich</h2>
            </div>
          </header>
          <p>
            A <strong>isoterma de Langmuir</strong> foi desenvolvida para representar adsorção em
            <strong>monocamada</strong> sobre uma superfície ideal, com calor de adsorção
            independente da cobertura. Por simplicidade e versatilidade, é amplamente usada para
            isotermas do tipo I, com bons resultados mesmo quando essas condições não são
            satisfeitas.
          </p>
          <div class="formula">
            <span class="formula__label">W = W<sub>max</sub> · K · c / (1 + K · c)</span>
          </div>
          <p class="factor__example">
            W = quantidade de substância adsorvida; W<sub>max</sub> = máximo que pode ser adsorvido
            (limite de saturação); c = concentração da substância no fluido; K = constante de
            adsorção.
          </p>
          <ul class="key-points">
            <li>Quando K é grande e K·c ≫ 1, a isoterma é <strong>muito favorável</strong>.</li>
            <li>
              Quando K·c &lt; 1, a isoterma é próxima da linear — adequada só a gases pouco
              adsorvidos.
            </li>
            <li>
              O modelo se estende a sistemas multicomponentes:
              <span class="equation">
                W<sub>1</sub> = W<sub>max</sub>·K<sub>1</sub>c<sub>1</sub> / (1 + K<sub>1</sub>c<sub
                  >1</sub
                >
                + K<sub>2</sub>c<sub>2</sub> + …)
              </span>
            </li>
          </ul>

          <h3>Freundlich</h3>
          <p>
            Para isotermas extremamente favoráveis, a equação empírica de Freundlich costuma
            correlacionar melhor — particularmente para adsorção de líquidos, quando m &lt; 1:
          </p>
          <div class="formula">
            <span class="formula__label">W = b · c<sup>m</sup></span>
          </div>
          <p class="factor__example">b e m são constantes empíricas.</p>
          <p class="card-note">
            A <strong>classificação de Brunauer</strong> organiza as isotermas em tipos: as do tipo
            I são as de Langmuir, e as formas mais complexas estão associadas à adsorção multicamada
            e/ou a variações de tamanho de poro.
          </p>

          <h3>Aplicações</h3>
          <ul class="key-points">
            <li>Purificação — inclusive purificação de proteínas.</li>
            <li>Remoção de corantes e outros poluentes de efluentes.</li>
            <li>Tratamento de água com gosto e odor (carvão ativado em pó).</li>
            <li>Separação e recuperação de solventes e de produtos de alto valor agregado.</li>
          </ul>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>
              Adsorção = concentração espontânea em superfície sólida; adsorbato + adsorvente.
            </li>
            <li>Quimissorção: ligação química, irreversível, ΔH grande (~−120 kJ/mol).</li>
            <li>
              Fisissorção: van der Waals, reversível, ΔH ~ entalpia de condensação (−60 kJ/mol).
            </li>
            <li>Adsorventes: carvão ativado, sílica-gel, alumina ativada, zeólitas.</li>
            <li>IUPAC: micro &lt; 2 nm; meso 2–50 nm; macro 50–7500 nm; mega &gt; 7,5 μm.</li>
            <li>Isoterma favorável = convexa; desfavorável = côncava.</li>
            <li>Langmuir: W = W<sub>max</sub>Kc/(1 + Kc); Freundlich: W = b·c<sup>m</sup>.</li>
          </ul>
          <p class="study-note__source">
            Base: aula “Adsorção” (Operações Unitárias, Profa. Dra. Joelise Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/destilacao">
            <span>Anterior</span>
            ← Destilação
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/extracao">
            <span>Próximo</span>
            Extração líquido-líquido →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
