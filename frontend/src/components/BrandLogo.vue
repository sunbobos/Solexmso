<script setup lang="ts">
import { asset } from "@/data/company";
</script>
<template>
  <RouterLink to="/" class="official-brand" aria-label="SOLEX 쏠렉스 홈">
    <img :src="asset('solex-logo')" alt="Solex" width="354" height="130" />
  </RouterLink>
</template>
