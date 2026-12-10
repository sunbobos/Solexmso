<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { Menu, X, ArrowUpRight } from "lucide-vue-next";
import { asset } from "@/data/company";
defineProps<{ variant: "a" | "b" | "c" }>();
const open = ref(false);
const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape" && open.value) {
    open.value = false;
    document.getElementById("menu-toggle")?.focus();
  }
};
onMounted(() => window.addEventListener("keydown", closeOnEscape));
onUnmounted(() => window.removeEventListener("keydown", closeOnEscape));
const links = [
  { href: "#about", label: "회사소개" },
  { href: "#products", label: "제품·솔루션" },
  { href: "#industries", label: "적용 산업" },
  { href: "#technology", label: "기술·서비스" },
];
</script>

<template>
  <a class="skip-link" href="#main">본문으로 이동</a>
  <header class="site-header" :class="`header-${variant}`">
    <a href="#main" class="brand" aria-label="SOLEX 메인으로">
      <img
        v-if="variant === 'b'"
        :src="asset('solex-logo')"
        alt="Solex"
        class="original-logo"
        width="130"
        height="48"
      />
      <template v-else
        ><span class="wordmark">SOLEX<span class="logo-dot">↗</span></span
        ><span class="brand-caption">POWER SOLUTION PROVIDER</span></template
      >
    </a>
    <nav aria-label="주 메뉴" class="desktop-nav">
      <a v-for="link in links" :key="link.href" :href="link.href">{{
        link.label
      }}</a>
    </nav>
    <button
      id="menu-toggle"
      class="menu-toggle"
      :aria-expanded="open"
      aria-controls="mobile-nav"
      :aria-label="open ? '메뉴 닫기' : '메뉴 열기'"
      @click="open = !open"
    >
      <X v-if="open" /><Menu v-else />
    </button>
    <nav
      v-if="open"
      id="mobile-nav"
      class="mobile-nav"
      aria-label="모바일 주 메뉴"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        @click="open = false"
        >{{ link.label }} <ArrowUpRight :size="18"
      /></a>
    </nav>
  </header>
</template>
