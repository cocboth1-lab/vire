<script setup>
import { ref } from 'vue';

const beforeSrc = '/assets/before.png';
const afterSrc = '/assets/after.png';
const pos = ref(50);
const dragging = ref(false);
const container = ref(null);
const available = ref(true);

function setFromClientX(clientX) {
  const el = container.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
  pos.value = (x / rect.width) * 100;
}

function onDown(e) { dragging.value = true; setFromClientX(e.clientX); }
function onMove(e) { if (!dragging.value) return; setFromClientX(e.clientX); }
function onUp() { dragging.value = false; }
</script>

<template>
  <figure v-show="available" class="max-w-lg mx-auto mb-4 select-none">
    <div
      ref="container"
      class="group relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-brand-primary/5 border border-white/20 dark:border-white/10 cursor-ew-resize"
      @pointerdown="onDown" @pointermove="onMove" @pointerup="onUp" @pointerleave="onUp"
    >
      <img :src="afterSrc" alt="After" class="absolute inset-0 w-full h-full object-cover" draggable="false" loading="lazy" @error="available = false" />
      <img :src="beforeSrc" alt="Before" class="absolute inset-0 w-full h-full object-cover" draggable="false" loading="lazy" :style="{ clipPath: `inset(0 ${100 - pos}% 0 0)` }" @error="available = false" />

      <span class="absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-black/50 text-white/90 backdrop-blur-md border border-white/10">Before</span>
      <span class="absolute top-3 right-3 text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-primary/70 text-white backdrop-blur-md border border-white/10">After</span>

      <div class="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.3)] pointer-events-none" :style="{ left: `${pos}%` }">
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-xl flex items-center justify-center text-brand-primary">
          <iconify-icon icon="ph:arrows-left-right-bold" width="16" />
        </div>
      </div>
    </div>
    <figcaption class="mt-2 text-xs text-slate-400 dark:text-slate-500 text-center">
      Drag to compare — watermark removed losslessly
    </figcaption>
  </figure>
</template>
