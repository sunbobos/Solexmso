<script setup lang="ts">
import { ArrowUpRight, Check, LayoutGrid } from "lucide-vue-next";
const base = import.meta.env.BASE_URL;
const concepts = [
  {
    id: "a",
    name: "Precision & Trust",
    title: "기술이 먼저 보이는 홈페이지",
    tag: "기술 · 신뢰",
    description:
      "딥 네이비와 실제 설비 사진으로 전문성을 전달합니다. 기술 역량과 산업별 적용을 균형 있게 보여주는 기업형 구성입니다.",
    keywords: ["네이비 · 블루", "기술 신뢰도", "균형 있는 정보"],
    recommended: true,
  },
  {
    id: "b",
    name: "Simply Engineered",
    title: "제품을 쉽게 찾는 홈페이지",
    tag: "제품 · 정보",
    description:
      "밝은 여백과 명확한 제품 구분으로 필요한 정보를 빠르게 찾습니다. 제품 비교와 정보 탐색에 집중한 실용적인 구성입니다.",
    keywords: ["화이트 · 세이지", "제품 탐색", "명확한 정보 동선"],
    recommended: false,
  },
  {
    id: "c",
    name: "The Next Material",
    title: "가능성을 이야기하는 홈페이지",
    tag: "브랜드 · 성장",
    description:
      "구리 소재의 색감과 큰 타이포그래피로 인상을 남깁니다. 기존 산업용 전원 기술에서 전해동박 분야로 이어지는 이야기를 담았습니다.",
    keywords: ["아이보리 · 코퍼", "브랜드 스토리", "제박 사업 방향"],
    recommended: false,
  },
];
</script>
<template>
  <div class="concept-gallery">
    <header class="gallery-header">
      <span class="wordmark">SOLEX<span class="logo-dot">↗</span></span
      ><span>WEBSITE DESIGN STUDY / 2026.10</span>
    </header>
    <main class="gallery-main">
      <div class="gallery-intro">
        <p class="eyebrow"><LayoutGrid :size="15" /> MAIN PAGE CONCEPTS</p>
        <h1>하나의 쏠렉스.<br /><span>세 가지 첫인상.</span></h1>
        <p>
          같은 기술과 경험을 서로 다른 방식으로 전합니다.<br />각 시안을 열어
          화면 구성과 정보의 흐름을 비교해 보세요.
        </p>
      </div>
      <div class="gallery-grid">
        <article
          v-for="concept in concepts"
          :key="concept.id"
          class="concept-card"
          :class="`card-${concept.id}`"
        >
          <RouterLink
            :to="`/concept/${concept.id}`"
            class="concept-preview"
            :aria-label="`${concept.id.toUpperCase()} ${concept.name} 시안 열기`"
            ><img
              :src="`${base}previews/${concept.id}.jpg`"
              :alt="`${concept.name} 메인페이지 미리보기`"
              width="720"
              height="540" /><span class="concept-letter">{{
              concept.id.toUpperCase()
            }}</span
            ><span class="preview-open"
              >시안 열기 <ArrowUpRight :size="19" /></span
          ></RouterLink>
          <div class="concept-card-body">
            <div class="concept-meta">
              <span>{{ concept.tag }}</span
              ><span v-if="concept.recommended" class="recommend"
                ><Check :size="12" /> 추천</span
              >
            </div>
            <h2>{{ concept.name }}</h2>
            <h3>{{ concept.title }}</h3>
            <p>{{ concept.description }}</p>
            <div class="concept-keywords">
              <span v-for="keyword in concept.keywords" :key="keyword">{{
                keyword
              }}</span>
            </div>
            <RouterLink :to="`/concept/${concept.id}`" class="concept-card-link"
              >{{ concept.id.toUpperCase() }}안 직접 살펴보기
              <ArrowUpRight :size="19"
            /></RouterLink>
          </div>
        </article>
      </div>
      <div class="gallery-note">
        <div>
          <b>이번 검토 범위</b
          ><span>PC·모바일 메인페이지 3개 시안 + 공통 프로젝트 구성</span>
        </div>
        <div>
          <b>다음 단계</b
          ><span
            >A안을 기준으로 7개 페이지를 구현했습니다. 전화번호와 문의 항목은
            제외했습니다.</span
          >
        </div>
      </div>
    </main>
    <footer class="gallery-footer">
      <span>SOLEX CO., LTD</span
      ><span>콘텐츠 기준: 회사소개서 · 제박용 정류기 사업계획서</span
      ><span>DESIGN PROPOSAL 01</span>
    </footer>
  </div>
</template>
