<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";
defineProps<{
  to: string;
  eyebrow: string;
  title: string;
  description: string;
}>();
</script>
<template>
  <RouterLink :to="to" class="related-link"
    ><div>
      <span class="eyebrow">{{ eyebrow }}</span>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
    <ArrowUpRight :size="28"
  /></RouterLink>
</template>
