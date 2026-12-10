<script setup lang="ts">
defineProps<{ variant: "a" | "b" | "c" }>();
</script>
<template>
  <footer class="site-footer" :class="`footer-${variant}`">
    <div class="container footer-inner">
      <a href="#main" class="footer-logo">SOLEX<span>®</span></a
      ><span>쏠렉스 · SOLEX CO., LTD<br />Power Solution Provider</span
      ><span>© {{ new Date().getFullYear() }} SOLEX. All rights reserved.</span
      ><a href="#main" class="back-top">맨 위로 ↑</a>
    </div>
  </footer>
</template>
