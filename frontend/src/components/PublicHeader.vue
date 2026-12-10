<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { Menu, X, ArrowUpRight } from "lucide-vue-next";
import BrandLogo from "./BrandLogo.vue";
import { navigation } from "@/data/site";
const route = useRoute();
const menuOpen = ref(false);
const toggle = ref<HTMLButtonElement | null>(null);
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);
function escapeMenu(event: KeyboardEvent) {
  if (event.key === "Escape" && menuOpen.value) {
    menuOpen.value = false;
    toggle.value?.focus();
  }
}
function resizeMenu() {
  if (window.innerWidth > 1100) menuOpen.value = false;
}
onMounted(() => {
  window.addEventListener("keydown", escapeMenu);
  window.addEventListener("resize", resizeMenu);
});
onUnmounted(() => {
  window.removeEventListener("keydown", escapeMenu);
  window.removeEventListener("resize", resizeMenu);
});
</script>
<template>
  <a href="#main" class="skip-link">본문 바로가기</a>
  <header class="public-header">
    <div class="container public-header-inner">
      <BrandLogo />
      <nav class="public-desktop-nav" aria-label="주 메뉴">
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to">{{
          item.label
        }}</RouterLink>
      </nav>
      <button
        ref="toggle"
        class="public-menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="public-mobile-nav"
        :aria-label="menuOpen ? '메뉴 닫기' : '메뉴 열기'"
        @click="menuOpen = !menuOpen"
      >
        <X v-if="menuOpen" :size="24" /><Menu v-else :size="24" />
      </button>
    </div>
    <nav
      v-if="menuOpen"
      id="public-mobile-nav"
      class="public-mobile-nav"
      aria-label="모바일 주 메뉴"
    >
      <RouterLink
        v-for="item in navigation"
        :key="item.to"
        :to="item.to"
        @click="menuOpen = false"
        ><span>{{ item.label }}</span
        ><ArrowUpRight :size="18"
      /></RouterLink>
    </nav>
  </header>
</template>
