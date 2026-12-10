<script setup lang="ts">
import PublicHeader from "./PublicHeader.vue";
import PublicFooter from "./PublicFooter.vue";
</script>
<template>
  <div class="concept concept-a public-site">
    <PublicHeader />
    <RouterView />
    <PublicFooter />
  </div>
</template>
