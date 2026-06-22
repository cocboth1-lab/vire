<script setup>
import { ref } from 'vue';
import SiteHeader from './components/SiteHeader.vue';
import ImageRemover from './components/ImageRemover.vue';
import VideoRemover from './components/VideoRemover.vue';

const tab = ref('image');
</script>

<template>
  <SiteHeader />

  <main class="flex-grow w-full relative">
    <!-- ambient warm glow -->
    <div class="fixed inset-0 pointer-events-none overflow-hidden">
      <div class="absolute top-[-15%] right-[-10%] w-[600px] h-[600px] rounded-full bg-caramel-400/5 blur-[140px]" />
      <div class="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-caramel-300/4 blur-[100px]" />
    </div>

    <div class="relative z-10 max-w-2xl mx-auto px-4 py-12 md:py-16">
      <!-- Hero -->
      <div class="text-center mb-8">
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight text-coffee-cream mb-3">
          Vire
        </h1>
        <p class="text-coffee-muted text-base max-w-md mx-auto leading-relaxed">
          Local &bull; Secure &bull; Private
        </p>
      </div>

      <!-- Image / Video tabs -->
      <div class="flex justify-center mb-8">
        <div class="inline-flex p-1 rounded-xl bg-coffee-card border border-coffee-border" role="tablist">
          <button
            role="tab" :aria-selected="tab === 'image'"
            @click="tab = 'image'"
            :class="['flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
              tab === 'image' ? 'bg-caramel-400 text-coffee-bg shadow-md shadow-caramel-400/20' : 'text-coffee-muted hover:text-coffee-text']"
          >
            <iconify-icon icon="ph:image-bold" width="18" /> Images
          </button>
          <button
            role="tab" :aria-selected="tab === 'video'"
            @click="tab = 'video'"
            :class="['flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all',
              tab === 'video' ? 'bg-caramel-400 text-coffee-bg shadow-md shadow-caramel-400/20' : 'text-coffee-muted hover:text-coffee-text']"
          >
            <iconify-icon icon="ph:video-camera-bold" width="18" /> Video
            <span class="text-[10px] font-bold bg-caramel-400/20 text-caramel-400 px-1.5 py-0.5 rounded-full">Beta</span>
          </button>
        </div>
      </div>

      <!-- Tool -->
      <ImageRemover v-show="tab === 'image'" />
      <VideoRemover v-show="tab === 'video'" />

    </div>
  </main>
</template>
