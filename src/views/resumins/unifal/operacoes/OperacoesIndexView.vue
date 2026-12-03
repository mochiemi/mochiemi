<template>
  <div class="resumins">
    <div class="page-shell">
      <nav class="breadcrumb" aria-label="Você está aqui">
        <router-link to="/resumins">Resumins</router-link>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>UNIFAL-MG</span>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>Operações Unitárias</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">UNIFAL-MG · OPERAÇÕES UNITÁRIAS</p>
        <h1 class="intro__title">Operações Unitárias</h1>
        <p class="intro__lead">
          Resumos por assunto: o que distingue operação unitária de processo unitário, as
          propriedades de fluidos e de sólidos particulados, as operações mecânicas — fragmentação,
          mistura, sedimentação e filtração — e as operações de transferência de massa, de
          destilação e adsorção à extração e à secagem.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Profa. Dra. Joelise Angelotti</span>
          <span class="intro__chip">13 tópicos + exercícios</span>
          <span class="intro__chip">Teoria + prática de laboratório</span>
        </div>
      </header>

      <aside class="study-note">
        <h2>Como usar</h2>
        <p>
          Cada assunto tem uma página própria, com índice, cartões curtos e tabelas de referência
          rápida. A ordem segue o percurso da disciplina: primeiro os fundamentos e as propriedades
          (conceitos, fluidos, sólidos), depois as operações mecânicas com sólidos e com fluidos,
          depois as separações, as operações de transferência de massa e, por fim, a secagem e a
          liofilização.
        </p>
        <p class="study-note__source">
          Base: material das aulas da Profa. Dra. Joelise Angelotti (UNIFAL-MG) — introdução e
          conceitos básicos, fluidos, sólidos particulados, fragmentação, mistura, filtração,
          sedimentação e centrifugação, transferência de massa, destilação, adsorção, extração
          líquido-líquido, secagem e liofilização.
        </p>
      </aside>

      <section class="subject" aria-labelledby="subject-fundamentos">
        <h2 id="subject-fundamentos">Unidade I — Fundamentos</h2>
        <p class="subject__lead">
          O vocabulário e as propriedades que aparecem em todas as operações seguintes.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in fundamentosTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumo →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-mecanicas">
        <h2 id="subject-mecanicas">Unidade II — Operações mecânicas</h2>
        <p class="subject__lead">
          Reduzir tamanho e homogeneizar material: os esforços, os equipamentos e os critérios de
          escolha.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in mecanicasTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumo →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-separacoes">
        <h2 id="subject-separacoes">Unidade III — Separações mecânicas</h2>
        <p class="subject__lead">
          Quem se move — o sólido ou o líquido — define a operação e a força motriz.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in separacoesTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumo →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-massa">
        <h2 id="subject-massa">Unidade IV — Transferência de massa</h2>
        <p class="subject__lead">
          Separar por diferença de composição: estágios, equilíbrio e as grandes operações de
          purificação.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in massaTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumo →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-calor-massa">
        <h2 id="subject-calor-massa">Unidade V — Calor e massa simultâneos</h2>
        <p class="subject__lead">
          A operação unitária mais usada na produção de medicamentos — e sua versão nobre, a frio.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in calorMassaTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumo →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-exercicios">
        <h2 id="subject-exercicios">Exercícios resolvidos</h2>
        <p class="subject__lead">O equacionamento aplicado, com todos os passos abertos.</p>

        <div class="topic-grid topic-grid--single">
          <router-link
            v-for="topic in exerciciosTopics"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir exercícios →</span>
          </router-link>
        </div>

        <p class="coming-soon">
          Novos exercícios resolvidos serão adicionados conforme as listas da disciplina.
        </p>
      </section>

      <nav class="topic-nav" aria-label="Navegação entre resumos">
        <router-link class="topic-nav__link" to="/resumins">
          <span>Voltar</span>
          ← Todos os resumos
        </router-link>
        <router-link class="topic-nav__link" to="/resumins/unifal/operacoes/conceitos">
          <span>Começar por</span>
          Conceitos básicos →
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'

const fundamentosTopics = [
  {
    to: '/resumins/unifal/operacoes/conceitos',
    tag: 'Aulas 1 e 2',
    title: 'Conceitos básicos',
    description:
      'Operação × processo unitário (Little, 1915), considerações gerais, classificação pelo modelo físico, equilíbrio, força motriz, configuração de fluxo, regimes de operação e unidades.',
  },
  {
    to: '/resumins/unifal/operacoes/fluidos',
    tag: 'Aula 7',
    title: 'Propriedades dos fluidos',
    description:
      'Massa específica, densidade relativa, peso específico, pressão e seus três tipos, medidores, teorema de Stevin, Lei de Newton da viscosidade e classificação reológica completa.',
  },
  {
    to: '/resumins/unifal/operacoes/solidos',
    tag: 'Sólidos',
    title: 'Sólidos particulados',
    description:
      'Granulometria, esfericidade, diâmetro equivalente, densidades real e aparente, porosidade, métodos de determinação de tamanho, tamisação, série Tyler e peneiras industriais.',
  },
]

const mecanicasTopics = [
  {
    to: '/resumins/unifal/operacoes/cominuicao',
    tag: 'Aula 4 — Moagem',
    title: 'Fragmentação de sólidos',
    description:
      'Cominuição e sua importância farmacêutica, mecanismos de quebra, moinhos de martelos, rolos, discos, facas, bolas, energia fluida e coloidal, seleção de equipamento e fatores industriais.',
  },
  {
    to: '/resumins/unifal/operacoes/mistura',
    tag: 'Aula 4 — Mistura',
    title: 'Agitação e mistura',
    description:
      'Agitação × mistura, índice de mistura, misturas positiva, negativa e neutra, mistura de pós e de pastas, tanque agitado, impulsores, padrões de escoamento, vórtice e chicanas.',
  },
]

const separacoesTopics = [
  {
    to: '/resumins/unifal/operacoes/sedimentacao',
    tag: 'Gravidade e centrífuga',
    title: 'Sedimentação e centrifugação',
    description:
      'Classificação pelo movimento relativo das fases, decantação livre e influenciada, tipos de sedimentação, zonas e ponto crítico, decantadores, coagulação e floculação, centrífugas.',
  },
  {
    to: '/resumins/unifal/operacoes/filtracao',
    tag: 'Sólido-fluido',
    title: 'Filtração',
    description:
      'Conceito e classificação, mecanismos, tortas compressíveis, meios filtrantes, auxiliares de filtração, filtro-prensa, tambor rotativo, discos, filtração de ar por membranas e equacionamento.',
  },
]

const massaTopics = [
  {
    to: '/resumins/unifal/operacoes/transferencia-massa',
    tag: 'Fundamento',
    title: 'Operações com transferência de massa',
    description:
      'Equilíbrio entre fases, força motriz por diferença de composição, estágio ideal e eficiência, contato gás-líquido, líquido-líquido e sólido-líquido e critérios de escolha do processo separativo.',
  },
  {
    to: '/resumins/unifal/operacoes/destilacao',
    tag: 'Volatilidade',
    title: 'Destilação',
    description:
      'Esquema de coluna, seções enriquecida e de exaustão, balanço de materiais, equilíbrio líquido-vapor, azeótropos, prato teórico, refluxo, McCabe-Thiele, Ponchon-Savarit e tipos de destilação.',
  },
  {
    to: '/resumins/unifal/operacoes/adsorcao',
    tag: 'Superfície',
    title: 'Adsorção',
    description:
      'Adsorbato e adsorvente, quimissorção × fisissorção, adsorventes industriais, porosidade e classificação IUPAC de poros, isotermas e os modelos de Langmuir e Freundlich.',
  },
  {
    to: '/resumins/unifal/operacoes/extracao',
    tag: 'Solubilidade',
    title: 'Extração líquido-líquido',
    description:
      'Coeficiente de partição, escolha do solvente, variáveis de processo, diagrama triangular, regra da alavanca, modos de operação e equipamentos — misturador-decantador a extrator centrífugo.',
  },
]

const calorMassaTopics = [
  {
    to: '/resumins/unifal/operacoes/secagem',
    tag: 'Aula 15',
    title: 'Secagem e liofilização',
    description:
      'Psicrometria e carta psicrométrica, umidade do sólido e de equilíbrio, teoria, curva e taxa de secagem, tipos de secadores, leito fluidizado, spray dryer e todas as etapas da liofilização.',
  },
]

const exerciciosTopics = [
  {
    to: '/resumins/unifal/operacoes/filtracao/exercicios',
    tag: 'Filtração',
    title: 'Filtração — exercícios resolvidos',
    description:
      'Equação de filtração a pressão constante, método gráfico para obter α e Rm, projeto de filtro de tambor rotatório e determinação da compressibilidade da torta a partir de dados experimentais.',
  },
]
</script>
