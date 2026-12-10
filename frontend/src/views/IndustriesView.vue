<script setup lang="ts">
import { Cpu, Activity, Radio, Wrench, ArrowUpRight } from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
import { industries } from "@/data/company";
const details = [
  {
    icon: Cpu,
    tags: ["PCB", "반도체", "전자부품"],
    title: "정밀한 공정을 위한 전류 제어.",
    text: "도금과 표면처리의 운전 조건을 확인하고, 출력 방식과 제어 구성을 함께 검토합니다. 정류기를 생산 설비의 제어 흐름과 연결합니다.",
    checks: [
      "처리 면적과 요구 전류",
      "전류·전압 운전 패턴",
      "상위 설비 제어 및 모니터링",
    ],
    solutions: [
      { label: "DC / IGBT", to: "/solutions?category=dc" },
      { label: "Pulse / Reverse", to: "/solutions?category=pulse" },
      { label: "제어·모니터링", to: "/solutions?category=control" },
    ],
  },
  {
    icon: Activity,
    tags: ["MLCC", "그라비아", "아노다이징"],
    title: "다양한 표면, 서로 다른 전원 조건.",
    text: "전자부품의 도금부터 그라비아와 아노다이징까지, 소재와 처리 목적에 맞는 출력 조건을 확인합니다. 정류 방식과 냉각, 설치 형태를 함께 검토합니다.",
    checks: [
      "소재·처리 목적·욕조 조건",
      "요구 전압·전류 및 출력 방식",
      "설치 공간과 냉각 환경",
    ],
    solutions: [
      { label: "DC 정류기", to: "/solutions?category=dc" },
      { label: "Pulse / Reverse", to: "/solutions?category=pulse" },
      { label: "SCR 정류기", to: "/solutions?category=scr" },
    ],
  },
  {
    icon: Radio,
    tags: ["메인 전원", "두께 보정", "표면처리"],
    title: "전해동박의 다음 공정을 함께.",
    text: "드럼과 전극 구성, 목표 두께와 라인 속도를 기준으로 메인·보조·표면처리 정류기의 요구 사양을 정의합니다. 실제 고객 조건에 기반한 공동검증을 추진합니다.",
    checks: [
      "드럼·전극 및 전해액 조건",
      "목표 두께·폭과 라인 속도",
      "전류 분포·제어 및 검증 기준",
    ],
    solutions: [{ label: "제박용 정류기 자세히 보기", to: "/copper-foil" }],
  },
  {
    icon: Wrench,
    tags: ["수처리", "자원 회수", "연구개발"],
    title: "표준 사양 밖의 요구에도 유연하게.",
    text: "전해 기반 수처리, 귀금속 회수와 연구개발 등 특수 목적의 전원을 검토합니다. 필요한 정밀도, 운전 방식과 부하의 특성부터 확인합니다.",
    checks: [
      "시험 목적과 부하 특성",
      "출력 범위 및 제어 정밀도 요구",
      "안전·보호 및 데이터 확인 범위",
    ],
    solutions: [
      { label: "전원 솔루션", to: "/solutions" },
      { label: "기술·시험 역량", to: "/technology" },
    ],
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="적용 산업"
      eyebrow="03 / INDUSTRIES"
      title="서로 다른 산업에,"
      accent="공정을 이해하는 전원."
      description="소재와 공정이 달라지면 전원의 조건도 달라집니다. 산업별 요구를 확인하고 필요한 출력과 제어를 연결합니다."
    />
    <div class="industry-jump-bar">
      <nav class="container" aria-label="산업별 바로가기">
        <a
          v-for="industry in industries"
          :key="industry.no"
          :href="'#industry-' + industry.no"
          ><span>{{ industry.no }}</span
          >{{ industry.title }}</a
        >
      </nav>
    </div>
    <section
      v-for="(industry, i) in industries"
      :id="'industry-' + industry.no"
      :key="industry.no"
      class="industry-detail-section"
      :class="{ 'soft-section': i % 2 === 1 }"
    >
      <div class="container industry-detail">
        <div class="industry-heading">
          <span class="industry-big-number">{{ industry.no }}</span
          ><component :is="details[i].icon" :size="40" :stroke-width="1.2" />
          <p class="eyebrow">{{ industry.en }}</p>
          <h2>{{ industry.title }}</h2>
          <span v-if="i === 2" class="status-label">고객 공동검증 추진</span>
          <div class="tag-row">
            <span v-for="tag in details[i].tags" :key="tag">{{ tag }}</span>
          </div>
        </div>
        <div>
          <h3>{{ details[i].title }}</h3>
          <p class="muted">{{ details[i].text }}</p>
          <div class="industry-checks">
            <h4>함께 검토할 조건</h4>
            <ul>
              <li v-for="check in details[i].checks" :key="check">
                {{ check }}
              </li>
            </ul>
          </div>
          <div class="industry-solution-links">
            <RouterLink
              v-for="solution in details[i].solutions"
              :key="solution.to"
              :to="solution.to"
              >{{ solution.label }}<ArrowUpRight :size="17"
            /></RouterLink>
          </div>
        </div>
      </div>
    </section>
    <section class="container compact-section">
      <div class="inline-consult">
        <div>
          <p class="eyebrow">YOUR PROCESS, OUR STARTING POINT</p>
          <h2>공정의 조건에서 시작하는 전원 설계.</h2>
          <p class="muted">
            처리 대상과 출력 조건을 기준으로 적합한 전원 구성을 검토합니다.
          </p>
        </div>
        <RouterLink to="/solutions" class="button button-blue"
          >제품·솔루션 살펴보기 <ArrowUpRight :size="18"
        /></RouterLink>
      </div>
    </section>
  </main>
</template>
