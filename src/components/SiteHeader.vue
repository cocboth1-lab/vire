<script setup>
import { ref, onMounted } from 'vue';

const isDark = ref(true);
onMounted(() => { isDark.value = true; });
</script>

<template>
  <header class="sticky top-0 z-50 bg-coffee-bg/80 backdrop-blur-xl border-b border-coffee-border">
    <div class="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
      <a href="/" class="flex items-center gap-2 noopener noreferrer no-underline group">
        <img src="/assets/logo.svg" alt="Vire" width="40" height="40" class="w-10 h-10 rounded-xl shadow-md shadow-caramel-400/20 group-hover:shadow-lg group-hover:shadow-caramel-400/30 transition-shadow" />
        <span class="text-base font-bold text-coffee-cream tracking-tight">
          Vi<span class="text-caramel-400">re</span>
        </span>
      </a>
    </div>
  </header>
</template>
