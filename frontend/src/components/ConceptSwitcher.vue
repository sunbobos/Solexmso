<script setup lang="ts">
import { LayoutGrid, ArrowUpRight } from "lucide-vue-next";
defineProps<{ current: "a" | "b" | "c" }>();
const options = [
  { id: "a", label: "기술·신뢰" },
  { id: "b", label: "제품·정보" },
  { id: "c", label: "브랜드·성장" },
];
</script>
<template>
  <aside class="concept-switcher" aria-label="메인페이지 시안 비교">
    <RouterLink
      to="/concepts"
      class="back-to-concepts"
      aria-label="시안 비교 페이지"
      ><LayoutGrid :size="15" /><span>시안 비교</span></RouterLink
    >
    <div class="concept-options">
      <RouterLink
        v-for="option in options"
        :key="option.id"
        :to="`/concept/${option.id}`"
        :class="{ selected: current === option.id }"
        :aria-current="current === option.id ? 'page' : undefined"
        ><b>{{ option.id.toUpperCase() }}</b
        ><span>{{ option.label }}</span></RouterLink
      >
    </div>
    <span class="preview-tag"
      >MAIN PAGE CONCEPT <ArrowUpRight :size="12"
    /></span>
  </aside>
</template>
