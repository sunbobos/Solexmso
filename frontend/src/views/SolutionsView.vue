<script setup lang="ts">
import { computed, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { Check } from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
import RelatedLink from "@/components/RelatedLink.vue";
import { asset, products } from "@/data/company";
const route = useRoute();
const router = useRouter();
const solutions = [
  {
    ...products[0],
    applications: "PCB · 반도체 · MLCC · 일반 도금",
    detail:
      "전류와 전압, 통전시간을 공정에 맞춰 제어합니다. 필요한 출력 용량과 설치 공간에 따라 Rack, Vertical, Stand 형태를 검토합니다.",
    points: [
      "정전류·정전압 운전 요구 확인",
      "소용량 정밀 전원부터 중·대용량 구성",
      "메모리 운전·외부 제어 사양 협의",
    ],
  },
  {
    ...products[1],
    applications: "정밀 도금 · 전자부품 · 표면처리",
    detail:
      "정방향과 역방향의 전류, 통전시간과 휴지시간을 조합해 공정에 필요한 파형을 구성합니다. 적용 파형과 주파수 범위는 요구 사양을 기준으로 협의합니다.",
    points: [
      "Pulse·Pulse Reverse 출력 방식",
      "파형과 운전 패턴의 개별 설정 검토",
      "공정 조건에 따른 동기·병렬 운전 협의",
    ],
  },
  {
    ...products[2],
    applications: "저전압·대전류 도금 · 산업용 전력 설비",
    detail:
      "Thyristor 기반 전력 제어를 사용합니다. 부하 특성과 정격 용량, 냉각 및 보호 조건을 함께 검토해 설비에 맞는 구성을 제안합니다.",
    points: [
      "산업 부하에 맞춘 전력부 구성",
      "설치 환경과 냉각 조건 검토",
      "운영·점검 접근성을 고려한 설계",
    ],
  },
  {
    ...products[3],
    applications: "도금 · 표면처리 · 설비 증설",
    detail:
      "정류 모듈을 랙 안에 다단으로 조합해 필요한 출력을 구성합니다. 모듈 단위로 조합하고, 제어기·계측기와 차단기·퓨즈·CT를 하나의 캐비닛에 통합했습니다.",
    points: [
      "정류 모듈 다단 병렬 구성",
      "제어기·계측기 일체형 캐비닛",
      "차단기·퓨즈·CT 보호 회로 내장",
    ],
  },
  {
    id: "control",
    label: "CONTROL / MONITORING",
    title: "전원과 공정을 연결하는 제어",
    short: "제어·모니터링",
    image: "control-system",
    description: "정류기 운전과 상위 설비 제어를 연결합니다.",
    applications: "설비 자동화 · 원격 운전 · 운전 데이터 확인",
    detail:
      "DSP 기반 제어, 단계·메모리 운전, 원격 제어 및 PC 모니터링을 현장 요구에 맞게 구성합니다. 통신 규격과 신호는 기존 설비와 함께 확인합니다.",
    features: ["DSP 기반 제어", "메모리·단계 운전", "PC 모니터링"],
    points: [
      "운전 조건 설정과 상태 모니터링",
      "설비별 제어 신호·통신 연계",
      "알람 및 운전 정보 확인",
    ],
  },
];
const activeIndex = computed(() =>
  Math.max(
    0,
    solutions.findIndex((item) => item.id === route.query.category),
  ),
);
async function select(index: number, focus = false) {
  await router.replace({
    query: { category: solutions[index].id },
    hash: route.hash,
  });
  if (focus) {
    await nextTick();
    document.getElementById(`solution-tab-${solutions[index].id}`)?.focus();
  }
}
function keydown(event: KeyboardEvent, index: number) {
  let target = index;
  if (event.key === "ArrowRight") target = (index + 1) % solutions.length;
  else if (event.key === "ArrowLeft")
    target = (index - 1 + solutions.length) % solutions.length;
  else if (event.key === "Home") target = 0;
  else if (event.key === "End") target = solutions.length - 1;
  else return;
  event.preventDefault();
  void select(target, true);
}
const housings = [
  {
    name: "Rack",
    label: "설비 내 통합",
    image: "precision-rectifier",
    text: "장비 내부나 랙에 통합하는 구성. 공간과 배선 동선을 함께 검토합니다.",
  },
  {
    name: "Vertical",
    label: "수직형 구성",
    image: "vertical-rectifier",
    text: "설치 면적과 장비 배치를 고려하는 수직형 구성입니다.",
  },
  {
    name: "Stand",
    label: "독립형 설치",
    image: "scr-rectifier",
    text: "출력 용량, 냉각 및 유지보수 접근성을 고려하는 독립형 구성입니다.",
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="제품·솔루션"
      eyebrow="02 / POWER SOLUTIONS"
      title="공정에 맞는 전원,"
      accent="하나의 파트너."
      description="필요한 출력과 부하 조건, 제어 방식까지. 쏠렉스가 고객의 설비에 맞는 전원 구성을 함께 설계합니다."
    />
    <section id="product-selection" class="container section-space">
      <div class="section-heading">
        <div>
          <p class="eyebrow">FIND YOUR SOLUTION</p>
          <h2>필요한 출력에서<br />솔루션을 찾으세요.</h2>
        </div>
        <p class="muted">제품군을 선택해 특징과 적용 방향을 확인하세요.</p>
      </div>
      <div class="solution-tabs" role="tablist" aria-label="제품군 선택">
        <button
          v-for="(item, i) in solutions"
          :id="`solution-tab-${item.id}`"
          :key="item.id"
          type="button"
          role="tab"
          :aria-selected="activeIndex === i"
          :aria-controls="`solution-panel-${item.id}`"
          :tabindex="activeIndex === i ? 0 : -1"
          @click="select(i)"
          @keydown="keydown($event, i)"
        >
          <span>0{{ i + 1 }}</span
          >{{ item.short }}
        </button>
      </div>
      <div
        v-for="(item, i) in solutions"
        v-show="activeIndex === i"
        :id="`solution-panel-${item.id}`"
        :key="item.id"
        class="solution-detail"
        role="tabpanel"
        :aria-labelledby="`solution-tab-${item.id}`"
        tabindex="0"
      >
        <div class="solution-detail-image">
          <img
            :src="asset(item.image)"
            :alt="item.short + ' 장비 사진'"
          /><span>{{ item.label }}</span>
        </div>
        <div class="solution-detail-copy">
          <p class="eyebrow">{{ item.label }}</p>
          <h3>{{ item.title }}</h3>
          <p class="muted">{{ item.detail }}</p>
          <ul class="check-list">
            <li v-for="point in item.points" :key="point">
              <Check :size="17" />{{ point }}
            </li>
          </ul>
          <div class="application-line">
            <span>적용 분야</span>
            <p>{{ item.applications }}</p>
          </div>
        </div>
      </div>
      <p class="technical-note">
        표시된 제품 사진은 구성 예시입니다. 출력 범위, 냉각, 보호 기능 및 통신
        지원은 모델과 주문 사양에 따라 협의합니다.
      </p>
    </section>
    <section class="soft-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">INSTALLATION FORMAT</p>
            <h2>설치 환경까지 고려한 구성.</h2>
          </div>
          <p class="muted">
            제품군과 요구 용량에 따라<br />적합한 외형을 검토합니다.
          </p>
        </div>
        <div class="housing-grid">
          <article v-for="item in housings" :key="item.name">
            <div>
              <img
                :src="asset(item.image)"
                :alt="item.name + ' 형태 정류기 예시'"
                loading="lazy"
              />
            </div>
            <p class="eyebrow">{{ item.label }}</p>
            <h3>{{ item.name }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </div>
    </section>
    <section class="container section-space">
      <div class="section-heading">
        <div>
          <p class="eyebrow">DEFINE YOUR SPECIFICATION</p>
          <h2>사양의 시작은,<br />네 가지 조건입니다.</h2>
        </div>
      </div>
      <div class="specification-grid">
        <article>
          <span>01 / OUTPUT</span>
          <h3>출력</h3>
          <p>필요 전압·전류, 출력 방식,<br />운전 시간과 부하 특성</p>
        </article>
        <article>
          <span>02 / ENVIRONMENT</span>
          <h3>환경</h3>
          <p>입력 전원, 설치 공간,<br />냉각과 현장 환경</p>
        </article>
        <article>
          <span>03 / CONTROL</span>
          <h3>제어</h3>
          <p>운전 패턴, 외부 제어,<br />PLC·통신 연계</p>
        </article>
        <article>
          <span>04 / OPERATION</span>
          <h3>운영</h3>
          <p>설치·시운전 일정,<br />점검과 유지보수 범위</p>
        </article>
      </div>
      <div class="related-grid">
        <RelatedLink
          to="/industries"
          eyebrow="INDUSTRIES"
          title="공정에서 찾아보기"
          description="적용 산업과 공정별 검토 사항을 확인하세요."
        /><RelatedLink
          to="/technology"
          eyebrow="TECHNOLOGY & QUALITY"
          title="제어·통신 자세히 보기"
          description="파형, 제어와 시험 체계를 소개합니다."
        />
      </div>
    </section>
  </main>
</template>
