<script setup lang="ts">
import {
  ClipboardCheck,
  ScanLine,
  RefreshCw,
  Wrench,
  Plus,
} from "lucide-vue-next";
import PageHero from "@/components/PageHero.vue";
const services = [
  {
    icon: ClipboardCheck,
    en: "PREVENTIVE MAINTENANCE",
    title: "예방점검",
    text: "출력 상태와 전력·제어부, 냉각과 연결 상태를 점검합니다. 사용 환경과 이력에 맞춰 관리 항목을 협의합니다.",
    items: ["운전·출력 상태 확인", "냉각·연결부 점검", "점검 이력 관리"],
  },
  {
    icon: ScanLine,
    en: "DIAGNOSIS & REPAIR",
    title: "진단·수리",
    text: "증상과 알람, 발생 조건을 바탕으로 원인을 확인합니다. 점검 결과에 따라 수리 범위와 방법을 안내합니다.",
    items: ["증상·발생 조건 확인", "전력·제어부 진단", "수리 후 동작 확인"],
  },
  {
    icon: RefreshCw,
    en: "RETROFIT & UPGRADE",
    title: "개조·개선",
    text: "노후 설비나 변경된 공정의 요구를 검토합니다. 기존 장비 조건에 맞춰 제어와 운전 기능의 개선을 협의합니다.",
    items: [
      "기존 설비 상태 검토",
      "제어·통신 개선 협의",
      "적용 범위·일정 검토",
    ],
  },
  {
    icon: Wrench,
    en: "PARTS & OPERATION",
    title: "부품·운영 지원",
    text: "모델과 사용 환경을 확인해 필요한 부품과 운영 지원을 검토합니다. 교체 가능 여부와 공급 조건은 개별 안내합니다.",
    items: [
      "모델·부품 사양 확인",
      "교체·공급 가능성 검토",
      "운전 조건 기술 지원",
    ],
  },
];
const steps = [
  {
    title: "장비·증상 확인",
    text: "장비 정보, 발생 증상과 현장 상황을 확인합니다.",
  },
  {
    title: "진단·범위 협의",
    text: "점검 방식, 방문 필요 여부와 작업 범위를 정합니다.",
  },
  {
    title: "점검·조치",
    text: "협의한 범위의 진단, 수리 또는 개선을 진행합니다.",
  },
  {
    title: "동작 확인·안내",
    text: "조치 결과를 확인하고 운영·관리 사항을 안내합니다.",
  },
];
const faqs = [
  {
    q: "점검에는 어떤 정보가 필요한가요?",
    a: "장비 모델과 제조번호, 알람 코드, 발생 시점 및 운전 조건을 확인합니다. 점검 이력이나 최근 변경 사항은 진단 범위를 정하는 데 도움이 됩니다.",
  },
  {
    q: "현장 방문 점검이 가능한가요?",
    a: "증상과 설치 환경을 먼저 확인한 후 현장 방문 필요 여부와 점검 범위를 협의합니다. 위치, 장비 수량, 현장 작업 가능 시간 등을 알려주시면 일정 검토에 도움이 됩니다.",
  },
  {
    q: "기존 장비의 제어·통신도 개선할 수 있나요?",
    a: "기존 장비의 전력·제어 구성과 요구 기능을 확인한 후 개조 가능 여부를 검토합니다. 모델 정보와 기존 제어 방식, 추가하려는 기능을 함께 알려주세요.",
  },
  {
    q: "유지보수 비용과 지원 일정은 어떻게 정해지나요?",
    a: "장비 상태, 작업 범위, 부품 수급과 계약 조건을 확인한 후 개별 안내합니다. 정기점검도 설비의 사용 환경과 운영 계획을 기준으로 협의합니다.",
  },
];
</script>
<template>
  <main id="main" tabindex="-1">
    <PageHero
      label="유지보수"
      eyebrow="06 / SERVICE & SUPPORT"
      title="전원을 만드는 기술,"
      accent="현장을 지키는 책임."
      description="안정적인 운전은 공급 이후에도 이어집니다. 예방점검, 진단·수리와 개선으로 고객의 설비 운영을 지원합니다."
    />
    <section class="container section-space">
      <div class="section-heading">
        <div>
          <p class="eyebrow">SUPPORT THROUGH THE LIFECYCLE</p>
          <h2>운영의 각 단계에,<br />필요한 지원을.</h2>
        </div>
      </div>
      <div class="service-grid">
        <article v-for="service in services" :key="service.title">
          <component :is="service.icon" :size="31" :stroke-width="1.3" />
          <p class="eyebrow">{{ service.en }}</p>
          <h3>{{ service.title }}</h3>
          <p>{{ service.text }}</p>
          <ul>
            <li v-for="item in service.items" :key="item">{{ item }}</li>
          </ul>
        </article>
      </div>
    </section>
    <section class="soft-section section-space">
      <div class="container">
        <div class="section-heading">
          <div>
            <p class="eyebrow">HOW WE SUPPORT YOU</p>
            <h2>상태를 확인하고,<br />필요한 조치를 연결합니다.</h2>
          </div>
          <p class="muted">
            장비와 현장 조건에 맞춰<br />지원 방법과 일정을 협의합니다.
          </p>
        </div>
        <div class="process-grid">
          <article v-for="(step, i) in steps" :key="step.title">
            <span>0{{ i + 1 }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </article>
        </div>
      </div>
    </section>
    <section class="container section-space support-preparation">
      <div class="support-contact">
        <p class="eyebrow">EQUIPMENT INFORMATION</p>
        <h2>장비 정보를 바탕으로<br />점검의 기준을 정합니다.</h2>
        <p>
          장비 사양과 운전 상태, 점검 이력을 기준으로<br />필요한 진단 범위를
          검토합니다.
        </p>
      </div>
      <ol class="support-checklist">
        <li>
          <span>01</span>
          <div>
            <h3>장비 정보</h3>
            <p>모델, 제조번호, 사용 기간과 설치 환경</p>
          </div>
        </li>
        <li>
          <span>02</span>
          <div>
            <h3>발생 증상</h3>
            <p>알람 코드, 발생 시점과 빈도, 출력·부하 상태</p>
          </div>
        </li>
        <li>
          <span>03</span>
          <div>
            <h3>운영·점검 이력</h3>
            <p>최근 설정 변경, 수리·부품 교체, 냉각 상태</p>
          </div>
        </li>
        <li>
          <span>04</span>
          <div>
            <h3>지원 요청</h3>
            <p>점검 목적, 희망 일정과 작업 가능 시간</p>
          </div>
        </li>
      </ol>
    </section>
    <section class="border-section">
      <div class="container section-space faq-section">
        <div>
          <p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2>자주 묻는 질문.</h2>
        </div>
        <div class="faq-list">
          <details v-for="(faq, i) in faqs" :key="faq.q">
            <summary>
              <span>0{{ i + 1 }}</span>
              <h3>{{ faq.q }}</h3>
              <Plus :size="20" />
            </summary>
            <p>{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>
  </main>
</template>
