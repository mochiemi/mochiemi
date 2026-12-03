<template>
  <div class="resumins">
    <div class="page-shell">
      <nav class="breadcrumb" aria-label="Você está aqui">
        <router-link to="/resumins">Resumins</router-link>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>Resumins da facul</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">RESUMINS · ENSINO SUPERIOR</p>
        <h1 class="intro__title">Resumins da facul</h1>
        <p class="intro__lead">
          Resumos do curso de Farmácia da UNIFAL-MG, agrupados por disciplina — das aulas teóricas e
          práticas aos guias de estudo por assunto. Cada disciplina tem uma página índice própria,
          com um cartão por tema.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">UNIFAL-MG · Farmácia</span>
          <span class="intro__chip">Por disciplina e por assunto</span>
          <span class="intro__chip">Teoria, práticas e exercícios</span>
        </div>
      </header>

      <aside class="study-note">
        <h2>Como usar</h2>
        <p>
          Comece pela disciplina e depois escolha o tema. Os resumos seguem, em geral, a ordem das
          unidades do programa de ensino e trazem tabelas de referência rápida para a revisão.
        </p>
        <p class="study-note__source">
          Procurando conteúdo do ensino médio? Ele ficou em
          <router-link to="/resumins/ensino-medio">Resumins — Ensino médio</router-link>.
        </p>
      </aside>

      <section class="subject" aria-labelledby="subject-disciplinas">
        <h2 id="subject-disciplinas">Disciplinas</h2>
        <p class="subject__lead">
          Três disciplinas organizadas até agora, com material das aulas e das práticas.
        </p>

        <div class="topic-grid">
          <router-link
            v-for="topic in disciplinas"
            :key="topic.to"
            :to="topic.to"
            class="topic-card"
          >
            <span class="topic-card__tag">{{ topic.tag }}</span>
            <h3 class="topic-card__title">{{ topic.title }}</h3>
            <p>{{ topic.description }}</p>
            <span class="topic-card__cta">Abrir resumos →</span>
          </router-link>
        </div>
      </section>

      <p class="coming-soon">Novas disciplinas serão adicionadas aqui.</p>

      <nav class="topic-nav" aria-label="Navegação entre resumos">
        <router-link class="topic-nav__link" to="/resumins">
          <span>Voltar</span>
          ← Todos os resumins
        </router-link>
        <router-link class="topic-nav__link" to="/resumins/unifal/farmacotec1">
          <span>Começar por</span>
          Farmacotécnica I →
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'

const disciplinas = [
  {
    to: '/resumins/unifal/farmacotec1',
    tag: 'DF 125 · Prof. Antonio Luengo Garcia',
    title: 'Farmacotécnica I',
    description:
      'Classificação dos medicamentos, operações, conservação e acondicionamento, adjuvantes, corretivos, cálculos farmacêuticos, soluções simples e extrativas, xaropes, alcóoleos, colírios, otofármacos e errinos — além de 2 relatórios de aulas práticas e da análise crítica de 8 formas farmacêuticas.',
  },
  {
    to: '/resumins/unifal/operacoes',
    tag: 'Profa. Joelise Angelotti',
    title: 'Operações Unitárias',
    description:
      'Conceitos básicos, propriedades de fluidos e de sólidos particulados, fragmentação, agitação e mistura, sedimentação e centrifugação, filtração, transferência de massa, destilação, adsorção, extração líquido-líquido, secagem e liofilização — 13 tópicos + exercícios resolvidos.',
  },
  {
    to: '/resumins/unifal/farmacovigilancia',
    tag: 'Guia por assunto',
    title: 'Farmacovigilância',
    description:
      'Resumo geral, reações adversas e sua classificação, farmacovigilância hospitalar (busca ativa e monitorização intensiva), escalas e avaliação de causalidade, e as obrigações da indústria na RDC 406/2020 e na IN 63/2020.',
  },
]
</script>
