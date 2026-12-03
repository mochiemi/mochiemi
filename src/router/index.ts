import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue'),
    },

    {
      path: '/posts',
      name: 'PostsList',
      component: () => import('@/views/PostsListView.vue'),
    },
    {
      path: '/post/:id',
      name: 'PostDetail',
      component: () => import('@/views/PostDetailView.vue'),
    },
    {
      path: '/sobre',
      name: 'Sobre',
      component: () => import('@/views/AboutView.vue'),
    },
    {
      path: '/horarios',
      name: 'Horarios',
      component: () => import('@/views/HorariosView.vue'),
    },
    {
      path: '/resumins',
      name: 'Resumins',
      component: () => import('@/views/ResuminsView.vue'),
    },
    {
      path: '/resumins/ensino-medio',
      name: 'ResuminsEnsinoMedio',
      component: () => import('@/views/resumins/EnsinoMedioView.vue'),
    },
    {
      path: '/resumins/facul',
      name: 'ResuminsFacul',
      component: () => import('@/views/resumins/FaculView.vue'),
    },
    {
      path: '/resumins/ensino-medio/quimica/equilibrio',
      alias: '/resumins/ensinomedio/quimica/equilibrio',
      name: 'ResuminsQuimicaEquilibrio',
      component: () => import('@/views/resumins/ensinomedio/quimica/EquilibrioQuimicoView.vue'),
    },
    {
      path: '/resumins/ensino-medio/quimica/cinetica',
      alias: '/resumins/ensinomedio/quimica/cinetica',
      name: 'ResuminsQuimicaCinetica',
      component: () => import('@/views/resumins/ensinomedio/quimica/CineticaQuimicaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia',
      alias: '/resumins/unifal/farmacovigilancia.view',
      name: 'ResuminsUnifalFarmacovigilancia',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaIndexView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/resumogeral',
      alias: '/resumins/unifal/farmacovigilancia/resumogeral.view',
      name: 'ResuminsUnifalFarmacovigilanciaResumoGeral',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaResumoGeralView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/reacoes-adversas',
      name: 'ResuminsUnifalFarmacovigilanciaReacoesAdversas',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaReacoesAdversasView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/hospitalar',
      name: 'ResuminsUnifalFarmacovigilanciaHospitalar',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaHospitalarView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/busca-ativa',
      name: 'ResuminsUnifalFarmacovigilanciaBuscaAtiva',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaBuscaAtivaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/escalas',
      name: 'ResuminsUnifalFarmacovigilanciaEscalas',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaEscalasView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/causalidade',
      name: 'ResuminsUnifalFarmacovigilanciaCausalidade',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaCausalidadeView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/industria-rdc',
      name: 'ResuminsUnifalFarmacovigilanciaIndustriaRdc',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaIndustriaRdcView.vue'),
    },
    {
      path: '/resumins/unifal/farmacovigilancia/industria-pratica',
      name: 'ResuminsUnifalFarmacovigilanciaIndustriaPratica',
      component: () =>
        import('@/views/resumins/unifal/farmacovigilancia/FarmacovigilanciaIndustriaPraticaView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes',
      alias: '/resumins/unifal/operacoes.view',
      name: 'ResuminsUnifalOperacoes',
      component: () => import('@/views/resumins/unifal/operacoes/OperacoesIndexView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/conceitos',
      name: 'ResuminsUnifalOperacoesConceitos',
      component: () => import('@/views/resumins/unifal/operacoes/ConceitosBasicosView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/fluidos',
      name: 'ResuminsUnifalOperacoesFluidos',
      component: () => import('@/views/resumins/unifal/operacoes/FluidosView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/solidos',
      name: 'ResuminsUnifalOperacoesSolidos',
      component: () => import('@/views/resumins/unifal/operacoes/SolidosParticuladosView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/cominuicao',
      name: 'ResuminsUnifalOperacoesCominuicao',
      component: () => import('@/views/resumins/unifal/operacoes/CominuicaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/mistura',
      name: 'ResuminsUnifalOperacoesMistura',
      component: () => import('@/views/resumins/unifal/operacoes/MisturaView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/sedimentacao',
      name: 'ResuminsUnifalOperacoesSedimentacao',
      component: () =>
        import('@/views/resumins/unifal/operacoes/SedimentacaoCentrifugacaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/filtracao',
      name: 'ResuminsUnifalOperacoesFiltracao',
      component: () => import('@/views/resumins/unifal/operacoes/FiltracaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/filtracao/exercicios',
      alias: '/resumins/unifal/operacoes/filtracao.view',
      name: 'ResuminsUnifalOperacoesFiltracaoExercicios',
      component: () => import('@/views/resumins/unifal/OperacoesFiltracaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/transferencia-massa',
      name: 'ResuminsUnifalOperacoesTransferenciaMassa',
      component: () => import('@/views/resumins/unifal/operacoes/TransferenciaMassaView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/destilacao',
      name: 'ResuminsUnifalOperacoesDestilacao',
      component: () => import('@/views/resumins/unifal/operacoes/DestilacaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/adsorcao',
      name: 'ResuminsUnifalOperacoesAdsorcao',
      component: () => import('@/views/resumins/unifal/operacoes/AdsorcaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/extracao',
      name: 'ResuminsUnifalOperacoesExtracao',
      component: () => import('@/views/resumins/unifal/operacoes/ExtracaoView.vue'),
    },
    {
      path: '/resumins/unifal/operacoes/secagem',
      name: 'ResuminsUnifalOperacoesSecagem',
      component: () => import('@/views/resumins/unifal/operacoes/SecagemLiofilizacaoView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1',
      name: 'ResuminsFarmacotec1',
      component: () => import('@/views/resumins/unifal/farmacotec1/Farmacotec1IndexView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/classificacao',
      name: 'ResuminsFarmacotec1Classificacao',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/ClassificacaoMedicamentosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/conservacao',
      name: 'ResuminsFarmacotec1Conservacao',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/ConservacaoAcondicionamentoView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/adjuvantes',
      name: 'ResuminsFarmacotec1Adjuvantes',
      component: () => import('@/views/resumins/unifal/farmacotec1/AdjuvantesView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/corretivos',
      name: 'ResuminsFarmacotec1Corretivos',
      component: () => import('@/views/resumins/unifal/farmacotec1/CorretivosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/calculos',
      name: 'ResuminsFarmacotec1Calculos',
      component: () => import('@/views/resumins/unifal/farmacotec1/CalculosFarmaceuticosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/solucoes',
      name: 'ResuminsFarmacotec1Solucoes',
      component: () => import('@/views/resumins/unifal/farmacotec1/SolucoesSimplesView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/extrativas',
      name: 'ResuminsFarmacotec1Extrativas',
      component: () => import('@/views/resumins/unifal/farmacotec1/SolucoesExtrativasView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/xaropes',
      name: 'ResuminsFarmacotec1Xaropes',
      component: () => import('@/views/resumins/unifal/farmacotec1/XaropesElixiresView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/alcooleos',
      name: 'ResuminsFarmacotec1Alcooleos',
      component: () => import('@/views/resumins/unifal/farmacotec1/AlcooleosGliceroleosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/colirios',
      name: 'ResuminsFarmacotec1Colirios',
      component: () => import('@/views/resumins/unifal/farmacotec1/ColiriosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/otologicos',
      name: 'ResuminsFarmacotec1Otologicos',
      component: () => import('@/views/resumins/unifal/farmacotec1/OtofarmacosErrinosView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/relatorios',
      name: 'ResuminsFarmacotec1Relatorios',
      component: () => import('@/views/resumins/unifal/farmacotec1/RelatoriosPraticaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas',
      name: 'ResuminsFarmacotec1Formas',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasFarmaceuticasView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/iodeto',
      name: 'ResuminsFarmacotec1FormasIodeto',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasIodetoPotassioView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/xarope',
      name: 'ResuminsFarmacotec1FormasXarope',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasXaropeClorfeniraminaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/elixir',
      name: 'ResuminsFarmacotec1FormasElixir',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasElixirParacetamolView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/tintura',
      name: 'ResuminsFarmacotec1FormasTintura',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasTinturaBeladonaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/colirio',
      name: 'ResuminsFarmacotec1FormasColirio',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasColirioZincoView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/otologico',
      name: 'ResuminsFarmacotec1FormasOtologico',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasOtologicoCarbonatoView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/errino',
      name: 'ResuminsFarmacotec1FormasErrino',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasErrinoNafazolinaView.vue'),
    },
    {
      path: '/resumins/unifal/farmacotec1/formas/suspensao',
      name: 'ResuminsFarmacotec1FormasSuspensao',
      component: () =>
        import('@/views/resumins/unifal/farmacotec1/formas/FormasSuspensaoAntiacidaView.vue'),
    },

    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      redirect: '/',
    },
  ],
})

export default router
