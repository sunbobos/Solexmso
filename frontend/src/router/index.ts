import { nextTick } from "vue";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      component: () => import("@/components/SiteLayout.vue"),
      children: [
        {
          path: "",
          name: "home",
          component: () => import("@/views/HomeView.vue"),
          meta: {
            title: "산업용 전원 솔루션",
            description:
              "쏠렉스 SOLEX — 산업용 정류기 설계·공급부터 제어, 설치·시운전과 유지보수까지 함께합니다.",
          },
        },
        {
          path: "company",
          component: () => import("@/views/CompanyView.vue"),
          meta: {
            title: "회사소개",
            description:
              "산업용 전원 솔루션 파트너 쏠렉스의 사업, 연혁과 협업 방식을 소개합니다.",
          },
        },
        {
          path: "solutions",
          component: () => import("@/views/SolutionsView.vue"),
          meta: {
            title: "제품·솔루션",
            description:
              "DC·IGBT, Pulse·Pulse Reverse, SCR 정류기와 제어·모니터링 솔루션을 확인하세요.",
          },
        },
        {
          path: "industries",
          component: () => import("@/views/IndustriesView.vue"),
          meta: {
            title: "적용 산업",
            description:
              "PCB·반도체, MLCC·표면처리, 전해동박과 특수 산업의 공정별 전원 솔루션.",
          },
        },
        {
          path: "copper-foil",
          component: () => import("@/views/CopperFoilView.vue"),
          meta: {
            title: "제박용 정류기",
            description:
              "전해동박 공정의 메인·보조·표면처리 정류기 개발과 고객 공동검증을 추진합니다.",
          },
        },
        {
          path: "technology",
          component: () => import("@/views/TechnologyView.vue"),
          meta: {
            title: "기술·품질",
            description:
              "DSP 제어와 산업용 통신 연계, 출력 파형과 시험·계측 역량을 소개합니다.",
          },
        },
        {
          path: "service",
          component: () => import("@/views/ServiceView.vue"),
          meta: {
            title: "유지보수",
            description:
              "쏠렉스 정류기의 예방점검, 진단·수리, 개조·개선 및 부품·운영 지원 안내.",
          },
        },
      ],
    },
    {
      path: "/concepts",
      component: () => import("@/views/ConceptsView.vue"),
      meta: { title: "메인페이지 시안 기록" },
    },
    { path: "/concept/a", redirect: "/" },
    {
      path: "/concept/b",
      component: () => import("@/views/ConceptB.vue"),
      meta: { title: "B안 시안 기록" },
    },
    {
      path: "/concept/c",
      component: () => import("@/views/ConceptC.vue"),
      meta: { title: "C안 시안 기록" },
    },
    {
      path: "/:pathMatch(.*)*",
      component: () => import("@/views/NotFoundView.vue"),
      meta: { title: "페이지를 찾을 수 없습니다" },
    },
  ],
  async scrollBehavior(to, from, saved) {
    if (saved) return saved;
    if (to.path === from.path && to.hash === from.hash) return false;
    if (to.hash) {
      await nextTick();
      if (document.getElementById(to.hash.slice(1)))
        return { el: to.hash, top: 100 };
    }
    return { top: 0 };
  },
});
router.afterEach(async (to, from) => {
  document.title = `SOLEX | ${String(to.meta.title)}`;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute(
      "content",
      String(
        to.meta.description ?? "쏠렉스 SOLEX — 공정에 맞춘 산업용 전원 솔루션.",
      ),
    );
  if (to.path !== from.path) {
    await nextTick();
    document.getElementById("main")?.focus({ preventScroll: true });
  }
});
export default router;
