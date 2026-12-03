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
        <span>Transferência de massa</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Operações com transferência de massa</h1>
        <p class="intro__lead">
          O que separa destilação, extração, adsorção e absorção do resto da disciplina: o conceito
          de estágio, a força motriz por diferença de composição e os equipamentos que repetem
          contato e separação até chegar à separação quase completa.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Aula — Transferência de massa</span>
          <span class="intro__chip">6 tópicos</span>
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
        </div>
      </header>

      <nav class="contents" aria-label="Nesta página">
        <span class="contents__label">Neste resumo</span>
        <a href="#equilibrio">Equilíbrio e força motriz</a>
        <a href="#operacoes">Principais operações</a>
        <a href="#estagio">Estágio e eficiência</a>
        <a href="#gas-liquido">Gás-líquido</a>
        <a href="#liquido-liquido">Líquido-líquido</a>
        <a href="#solido-liquido">Sólido-líquido</a>
      </nav>

      <div class="lesson">
        <article id="equilibrio" class="summary-card summary-card--featured">
          <header class="card-heading">
            <span class="card-heading__number">01</span>
            <div>
              <p class="card-heading__eyebrow">A ideia central</p>
              <h2>Contato entre fases, equilíbrio e força motriz</h2>
            </div>
          </header>
          <p>
            Quando se colocam em contato duas fases <strong>parcialmente miscíveis</strong> de
            composições diferentes, componentes passam de uma fase para a outra e vice-versa. A
            transferência cessa quando o <strong>equilíbrio</strong> é atingido — e no equilíbrio
            ainda existem <strong>duas fases</strong>, fisicamente separáveis uma da outra.
          </p>
          <ul class="key-points">
            <li>No equilíbrio, as duas fases têm composições diferentes entre si.</li>
            <li>E também diferentes das composições do instante do contato inicial.</li>
            <li>
              Existe, portanto, uma diferença das quantidades relativas dos componentes que serão
              transferidas entre as fases.
            </li>
          </ul>
          <p>
            A <strong>força motriz</strong> dessas operações é uma diferença na
            <strong>composição das fases</strong> — ou na taxa de transferência de massa dos
            constituintes da mistura. Sem gradiente de composição, não há transferência.
          </p>
          <div class="formula">
            <span class="formula__label">
              Diferença de composição entre as fases → transporte de massa
            </span>
          </div>
          <p class="card-note">
            A separação é uma consequência do equilíbrio, não da agitação: mesmo com contato
            perfeito, as fases terminarão com composições diferentes — e é essa diferença que se
            aproveita.
          </p>
        </article>

        <article id="operacoes" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">02</span>
            <div>
              <p class="card-heading__eyebrow">Mapa das operações</p>
              <h2>As principais operações de transferência de massa</h2>
            </div>
          </header>
          <div class="table-scroll">
            <table class="data-table">
              <caption>
                Operações de transferência de massa estudadas na disciplina.
              </caption>
              <thead>
                <tr>
                  <th scope="col">Operação</th>
                  <th scope="col">Fases em contato</th>
                  <th scope="col">Propriedade que diferencia</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Destilação</th>
                  <td>Líquido-vapor</td>
                  <td>Volatilidade relativa.</td>
                </tr>
                <tr>
                  <th scope="row">Extração líquido-líquido</th>
                  <td>Líquido-líquido</td>
                  <td>Solubilidade no solvente extrator.</td>
                </tr>
                <tr>
                  <th scope="row">Extração sólido-líquido (lixiviação)</th>
                  <td>Sólido-líquido</td>
                  <td>Solubilidade do soluto no solvente.</td>
                </tr>
                <tr>
                  <th scope="row">Adsorção</th>
                  <td>Sólido-fluido</td>
                  <td>Afinidade do adsorvato pela superfície do adsorvente.</td>
                </tr>
                <tr>
                  <th scope="row">Absorção e dessorção de gás</th>
                  <td>Gás-líquido</td>
                  <td>Solubilidade do gás no líquido.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>Exemplo visual: extração da penicilina</h3>
          <p>
            No caldo de fermentação há penicilina misturada a outras substâncias. Adiciona-se
            acetato de etila, agita-se e depois se separam as fases: a penicilina passa para o
            solvente. O soluto é o <strong>único componente transferido</strong> — a mistura inicial
            vira refinado à medida que perde soluto, e a fase solvente vira extrato à medida que o
            recebe.
          </p>
        </article>

        <article id="estagio" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">03</span>
            <div>
              <p class="card-heading__eyebrow">A ferramenta de projeto</p>
              <h2>Estágio, estágio ideal e eficiência</h2>
            </div>
          </header>
          <p>
            Um <strong>estágio</strong> é uma unidade de equipamento onde entram em contato duas
            fases diferentes que depois são <strong>separadas mecanicamente</strong>. Durante o
            contato, os componentes difusíveis se redistribuem entre as fases, resultando ao final
            (equilíbrio) em composição diferente da inicial.
          </p>
          <ul class="key-points">
            <li>
              Se o tempo de contato permite estabelecer o equilíbrio termodinâmico, tem-se um
              <strong>estágio de equilíbrio</strong> — também chamado ideal ou teórico.
            </li>
            <li>No equipamento real tem-se o <strong>estágio real</strong>, diferente do ideal.</li>
            <li>
              A <strong>eficiência</strong> é a razão entre a modificação de composição no estágio
              real e a modificação de composição no equilíbrio.
            </li>
            <li>
              Cada estágio deve separar as duas fases da forma mais completa possível e
              transportá-las aos estágios adjacentes; por economia, a força gravitacional é usada
              sempre que possível.
            </li>
            <li>
              Estágios múltiplos permitem variações de composição bem maiores que um único estágio —
              é o princípio dos <strong>equipamentos multiestágios</strong> (torre de destilação,
              coluna de extração).
            </li>
          </ul>
          <p class="card-note">
            <strong>Limite físico do multiestágio:</strong> gases, vapores e líquidos escoam com
            facilidade de um estágio para outro; os <strong>sólidos</strong> são muito mais difíceis
            de transferir — daí a complicação do contato sólido-líquido em contínuo.
          </p>
        </article>

        <article id="gas-liquido" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">04</span>
            <div>
              <p class="card-heading__eyebrow">Contato gás-líquido</p>
              <h2>Colunas com pratos ou bandejas</h2>
            </div>
          </header>
          <p>
            A grande diferença de densidade entre gases e líquidos faz com que a separação das fases
            seja relativamente fácil. As duas fases são misturadas pelo
            <strong>borbulhamento ascendente</strong> do gás no líquido: as bolhas sobem e se
            separam formando uma fase contínua gasosa quando atingem a superfície.
          </p>
          <ul class="key-points">
            <li>
              Os estágios são construídos em <strong>coluna vertical</strong>; o líquido desce por
              gravidade de estágio para estágio e o gás escoa para cima.
            </li>
            <li>
              Os estágios reais numa coluna vertical são os <strong>pratos</strong> ou
              <strong>bandejas</strong>.
            </li>
            <li>
              Tipos: prato perfurado, bandeja valvulada (com opérculos de válvulas) e bandejas com
              borbulhadores.
            </li>
          </ul>
        </article>

        <article id="liquido-liquido" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">05</span>
            <div>
              <p class="card-heading__eyebrow">Contato líquido-líquido</p>
              <h2>A gravidade dispersa mal duas fases densas</h2>
            </div>
          </header>
          <p>
            A diferença de densidade entre dois líquidos é pequena, então a gravidade é
            <strong>menos eficiente</strong> para dispersar as fases. Por isso
            <strong>não se usam bandejas com borbulhadores ou valvuladas</strong> na extração
            líquido-líquido: o escoamento induzido pela gravidade não produz dispersão adequada.
            Usam-se <strong>bandejas perfuradas</strong>.
          </p>

          <div class="two-columns">
            <section class="concept-panel concept-panel--mint">
              <h3>Misturador-decantador</h3>
              <p>
                Misturadores mecânicos dispersam as fases mais completamente que uma coluna de
                bandejas; em seguida a mistura vai para um tanque de decantação, onde as fases se
                separam pela ação da gravidade. Há versões com bombas misturadoras e arranjos em
                contracorrente.
              </p>
            </section>

            <section class="concept-panel concept-panel--rose">
              <h3>Quando a decantação não resolve</h3>
              <p>
                Quando as densidades das fases são iguais, a decantação é muito lenta e pode ser
                necessária uma <strong>centrífuga</strong> (F<sub>c</sub> ≫ F<sub>p</sub>). As
                emulsões também podem ser separadas em centrífugas.
              </p>
            </section>
          </div>
        </article>

        <article id="solido-liquido" class="summary-card">
          <header class="card-heading">
            <span class="card-heading__number">06</span>
            <div>
              <p class="card-heading__eyebrow">O caso mais difícil</p>
              <h2>Contato sólido-líquido e escolha do processo</h2>
            </div>
          </header>
          <p>
            O contato de sólido granulado com líquido ou gás em sistema multiestágio contínuo fica
            complicado pelos problemas de <strong>transporte de sólidos</strong> de um estágio para
            outro. O sólido pode ser transportado em cestos, mas a configuração de fluxo fica em
            contracorrente apenas em metade do sistema. Por isso o princípio dos
            <strong>sólidos fluidizados</strong> encontrou tantas aplicações no projeto de
            contactores sólido-líquido.
          </p>

          <h3>Como escolher o processo separativo</h3>
          <p>
            Para separar componentes de uma mistura homogênea usam-se as
            <strong>diferenças de propriedades</strong> dos constituintes — solubilidade,
            volatilidade. A propriedade que propiciar a <strong>maior diferença</strong> leva à
            separação mais fácil e mais econômica. A decisão considera:
          </p>
          <ul class="key-points">
            <li>Exigências de energia.</li>
            <li>Custo e disponibilidade dos materiais de processo e de construção.</li>
            <li>Impacto ambiental.</li>
            <li>Integração da etapa no processo industrial global.</li>
          </ul>
        </article>

        <aside class="study-note">
          <h2>Pontos-chave para prova</h2>
          <ul class="key-points">
            <li>Força motriz = diferença de composição entre as fases.</li>
            <li>No equilíbrio persistem duas fases separáveis, com composições diferentes.</li>
            <li>Estágio = contato + separação mecânica; ideal = equilíbrio termodinâmico.</li>
            <li>Eficiência = (variação real de composição) ÷ (variação de equilíbrio).</li>
            <li>Gás-líquido: pratos/bandejas (perfurados, valvulados, com opérculos).</li>
            <li>
              Líquido-líquido: bandejas perfuradas ou misturador-decantador; centrífuga se ρ iguais.
            </li>
            <li>Sólido-líquido: transporte de sólidos é o gargalo → leito fluidizado.</li>
          </ul>
          <p class="study-note__source">
            Base: aula “Operações com transferência de massa” (Operações Unitárias, Profa. Dra.
            Joelise Angelotti — UNIFAL-MG).
          </p>
        </aside>

        <nav class="topic-nav" aria-label="Navegação entre resumos">
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/filtracao">
            <span>Anterior</span>
            ← Filtração
          </router-link>
          <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/destilacao">
            <span>Próximo</span>
            Destilação →
          </router-link>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'
</script>
