<template>
  <div class="resumins">
    <div class="page-shell">
      <header class="intro">
        <p class="intro__eyebrow">FERRAMENTAS · RESUMINS</p>
        <h1 class="intro__title">Resumins</h1>
        <p class="intro__lead">
          Resumos de estudo em duas áreas separadas: os materiais do
          <strong>ensino médio</strong>, com ideias principais, fórmulas essenciais e exemplos
          resolvidos, e os do <strong>ensino superior</strong> — o conteúdo das aulas da UNIFAL-MG
          consolidado em páginas de revisão por assunto.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Ensino médio</span>
          <span class="intro__chip">Resumins da facul · UNIFAL-MG</span>
          <span class="intro__chip">Por assunto e por disciplina</span>
        </div>
      </header>

      <aside class="study-note">
        <h2>Como usar</h2>
        <p>
          Escolha primeiro a área. Dentro de cada uma, os resumos são páginas independentes, com
          índice próprio e cartões curtos. Os tópicos seguem, em geral, a ordem vista em sala de
          aula, mas não substituem o material didático nem a resolução de exercícios.
        </p>
        <p class="study-note__source">Para começar, escolha uma das duas áreas abaixo.</p>
      </aside>

      <section class="subject" aria-labelledby="subject-areas">
        <h2 id="subject-areas">Áreas</h2>

        <div class="topic-grid">
          <router-link v-for="area in areas" :key="area.to" :to="area.to" class="topic-card">
            <span class="topic-card__tag">{{ area.tag }}</span>
            <h3 class="topic-card__title">{{ area.title }}</h3>
            <p>{{ area.description }}</p>
            <span class="topic-card__cta">{{ area.cta }} →</span>
          </router-link>
        </div>
      </section>

      <section class="subject" aria-labelledby="subject-atalhos">
        <h2 id="subject-atalhos">Atalhos</h2>
        <p class="subject__lead">Vá direto para a disciplina que você está revisando.</p>

        <div class="topic-grid">
          <router-link
            v-for="disciplina in disciplinas"
            :key="disciplina.to"
            :to="disciplina.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ disciplina.tag }}</span>
            <h3 class="topic-card__title">{{ disciplina.title }}</h3>
            <p>{{ disciplina.description }}</p>
            <span class="topic-card__cta">Abrir resumos →</span>
          </router-link>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'

const areas = [
  {
    to: '/resumins/ensino-medio',
    tag: 'Ensino médio',
    title: 'Resumins — Ensino médio',
    description:
      'Resumos do ensino médio por disciplina: equilíbrio químico, cinética química e os próximos assuntos que entrarem. Fórmulas destacadas, exemplos resolvidos e cartões de revisão rápida.',
    cta: 'Abrir resumins do ensino médio',
  },
  {
    to: '/resumins/facul',
    tag: 'Ensino superior',
    title: 'Resumins da facul',
    description:
      'Resumos do curso de Farmácia da UNIFAL-MG por disciplina: Farmacotécnica I, Operações Unitárias e Farmacovigilância — com aulas teóricas, práticas e exercícios resolvidos.',
    cta: 'Abrir resumins da facul',
  },
]

const disciplinas = [
  {
    to: '/resumins/unifal/farmacotec1',
    tag: 'Facul · Farmacotécnica',
    title: 'Farmacotécnica I',
    description:
      'Temas, aulas práticas e a análise crítica de 8 formas farmacêuticas — em páginas separadas por assunto.',
  },
  {
    to: '/resumins/unifal/operacoes',
    tag: 'Facul · Operações Unitárias',
    title: 'Operações Unitárias',
    description:
      'Do conceito de operação unitária à secagem e liofilização: 13 tópicos divididos por assunto, mais os exercícios de filtração resolvidos.',
  },
  {
    to: '/resumins/unifal/farmacovigilancia',
    tag: 'Facul · Farmacovigilância',
    title: 'Farmacovigilância',
    description:
      'Reações adversas, busca ativa, escalas de causalidade e as obrigações da indústria na RDC 406/2020 e na IN 63/2020.',
  },
  {
    to: '/resumins/ensino-medio/quimica/equilibrio',
    tag: 'Ensino médio · Química',
    title: 'Química — equilíbrio e cinética',
    description:
      'Os dois resumos de química do ensino médio: equilíbrio químico (Le Chatelier, K e Q) e cinética (energia de ativação e lei da velocidade).',
  },
]
</script>
