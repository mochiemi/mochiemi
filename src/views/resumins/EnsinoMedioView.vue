<template>
  <div class="resumins">
    <div class="page-shell">
      <nav class="breadcrumb" aria-label="Você está aqui">
        <router-link to="/resumins">Resumins</router-link>
        <span class="breadcrumb__sep" aria-hidden="true">/</span>
        <span>Ensino médio</span>
      </nav>

      <header class="intro">
        <p class="intro__eyebrow">RESUMINS · ENSINO MÉDIO</p>
        <h1 class="intro__title">Resumins — Ensino médio</h1>
        <p class="intro__lead">
          Resumos de estudo do ensino médio, organizados por disciplina. Cada página traz as ideias
          principais, as fórmulas essenciais e exemplos resolvidos — feitos para revisar antes da
          prova, não para substituir o material didático ou a lista de exercícios.
        </p>
        <div class="intro__meta">
          <span class="intro__chip">Por disciplina</span>
          <span class="intro__chip">Química</span>
          <span class="intro__chip">Fórmulas e exemplos</span>
        </div>
      </header>

      <aside class="study-note">
        <h2>Como usar</h2>
        <p>
          Abra o assunto, percorra o índice da página e pare nos cartões que você ainda não domina.
          As fórmulas estão destacadas em blocos próprios, com a legenda de cada grandeza logo
          abaixo.
        </p>
        <p class="study-note__source">
          Os resumos de nível superior (UNIFAL-MG) ficaram em uma área separada:
          <router-link to="/resumins/facul">Resumins da facul</router-link>.
        </p>
      </aside>

      <section
        v-for="grupo in grupos"
        :id="grupo.id"
        :key="grupo.id"
        class="subject"
        :aria-labelledby="`${grupo.id}-titulo`"
      >
        <h2 :id="`${grupo.id}-titulo`">{{ grupo.disciplina }}</h2>
        <p class="subject__lead">{{ grupo.descricao }}</p>

        <div class="topic-grid" :class="{ 'topic-grid--single': grupo.topicos.length === 1 }">
          <router-link
            v-for="topic in grupo.topicos"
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

      <p class="coming-soon">Novos resumos do ensino médio serão adicionados aqui.</p>

      <nav class="topic-nav" aria-label="Navegação entre resumos">
        <router-link class="topic-nav__link" to="/resumins">
          <span>Voltar</span>
          ← Todos os resumins
        </router-link>
        <router-link class="topic-nav__link" to="/resumins/ensino-medio/quimica/equilibrio">
          <span>Começar por</span>
          Equilíbrio químico →
        </router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import '@/assets/styles/resumins.css'

const grupos = [
  {
    id: 'subject-quimica',
    disciplina: 'Química',
    descricao:
      'Reações, velocidade e equilíbrio: os três assuntos que sustentam a química do ensino médio e aparecem em quase toda prova.',
    topicos: [
      {
        to: '/resumins/ensino-medio/quimica/equilibrio',
        tag: 'Físico-química',
        title: 'Equilíbrio químico',
        description:
          'Reações reversíveis, princípio de Le Chatelier, constante de equilíbrio (K e Q) e aplicações em solução — Ka, Kb e Kps.',
      },
      {
        to: '/resumins/ensino-medio/quimica/cinetica',
        tag: 'Físico-química',
        title: 'Cinética química',
        description:
          'Velocidade das reações, energia de ativação, fatores que influenciam a velocidade e lei da velocidade.',
      },
    ],
  },
]
</script>
