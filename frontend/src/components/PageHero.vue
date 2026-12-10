<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";
defineProps<{
  label: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}>();
</script>
<template>
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumbs" aria-label="현재 위치">
        <RouterLink to="/">HOME</RouterLink><ArrowRight :size="12" /><span
          aria-current="page"
          >{{ label }}</span
        >
      </nav>
      <div class="page-hero-body">
        <div>
          <p class="eyebrow"><span class="live-dot"></span>{{ eyebrow }}</p>
          <h1>
            {{ title }}<br /><em>{{ accent }}</em>
          </h1>
        </div>
        <p class="page-hero-description">{{ description }}</p>
      </div>
      <div class="page-hero-rule" aria-hidden="true">
        <span></span><span>SOLEX / POWER SOLUTION PROVIDER</span>
      </div>
    </div>
  </section>
</template>
