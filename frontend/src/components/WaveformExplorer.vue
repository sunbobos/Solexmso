<script setup lang="ts">
import { ref } from "vue";
const selected = ref(0);
const waves = [
  {
    name: "DC",
    title: "연속적인 직류 출력",
    description:
      "설정한 조건으로 직류 출력을 공급합니다. 전류·전압과 통전시간을 공정 요구에 맞춰 검토합니다.",
    path: "M20 70H620",
  },
  {
    name: "Pulse",
    title: "통전과 휴지의 조합",
    description:
      "통전 구간과 휴지 구간을 반복합니다. 펄스의 크기와 시간은 공정 목적에 따라 협의합니다.",
    path: "M20 120H55V50H115V120H175V50H235V120H295V50H355V120H415V50H475V120H535V50H595V120H620",
  },
  {
    name: "Pulse Reverse",
    title: "정·역방향 출력을 제어",
    description:
      "정방향과 역방향 출력을 조합합니다. 각 방향의 전류와 시간, 휴지 조건을 검토합니다.",
    path: "M20 120H55V45H120V120H140V175H170V120H205V45H270V120H290V175H320V120H355V45H420V120H440V175H470V120H505V45H570V120H590V175H620",
  },
];
function move(event: KeyboardEvent, index: number) {
  let next = index;
  if (event.key === "ArrowRight") next = (index + 1) % waves.length;
  else if (event.key === "ArrowLeft")
    next = (index + waves.length - 1) % waves.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = waves.length - 1;
  else return;
  event.preventDefault();
  selected.value = next;
  document.getElementById(`wave-tab-${next}`)?.focus();
}
</script>
<template>
  <div class="wave-explorer">
    <div role="tablist" aria-label="출력 파형 선택" class="wave-tabs">
      <button
        v-for="(wave, i) in waves"
        :id="`wave-tab-${i}`"
        :key="wave.name"
        type="button"
        role="tab"
        :aria-selected="selected === i"
        :aria-controls="`wave-panel-${i}`"
        :tabindex="selected === i ? 0 : -1"
        @click="selected = i"
        @keydown="move($event, i)"
      >
        {{ wave.name }}
      </button>
    </div>
    <div
      v-for="(wave, i) in waves"
      v-show="selected === i"
      :id="`wave-panel-${i}`"
      :key="wave.name"
      role="tabpanel"
      :aria-labelledby="`wave-tab-${i}`"
      tabindex="0"
    >
      <div class="wave-chart">
        <span>OUTPUT CURRENT</span
        ><svg
          viewBox="0 0 640 220"
          role="img"
          :aria-label="wave.title + ' 개념도'"
        >
          <path
            d="M20 20V200M20 120H625"
            stroke="#6a8194"
            stroke-width="1"
            fill="none"
          />
          <path
            d="M20 45H620M20 195H620M120 20V200M220 20V200M320 20V200M420 20V200M520 20V200M620 20V200"
            stroke="#293e50"
            stroke-width="1"
            fill="none"
            stroke-dasharray="3 5"
          />
          <path :d="wave.path" stroke="#91bce0" stroke-width="3" fill="none" />
          <text x="4" y="125" fill="#9bb0c1" font-size="10">0</text>
          <text x="586" y="215" fill="#9bb0c1" font-size="10">TIME →</text></svg
        ><small>출력 파형 개념도 · 실제 측정 데이터가 아닙니다</small>
      </div>
      <div class="wave-explanation">
        <h3>{{ wave.title }}</h3>
        <p>{{ wave.description }}</p>
      </div>
    </div>
  </div>
</template>
