<script setup>
import { ref, computed } from 'vue';

let enginePromise = null;
function getEngine() {
  if (!enginePromise) {
    enginePromise = import('../engine/watermarkEngine.js').then(({ WatermarkEngine }) =>
      WatermarkEngine.create()
    );
  }
  return enginePromise;
}

const fileInput = ref(null);
const dragOver = ref(false);
const items = ref([]);

const doneItems = computed(() => items.value.filter(i => i.status === 'done'));
const hasResults = computed(() => items.value.length > 0);

function openPicker() { fileInput.value?.click(); }
function onDrop(e) { dragOver.value = false; handleFiles(e.dataTransfer.files); }
function onChange(e) { handleFiles(e.target.files); }

async function handleFiles(fileList) {
  const valid = Array.from(fileList).filter(f => f.type.startsWith('image/'));
  if (!valid.length) return;
  reset();

  let engine;
  try { engine = await getEngine(); } catch { alert('Error: watermark engine failed to load.'); return; }

  for (const file of valid) {
    const idx = items.value.push({
      name: `Vire_${file.name.replace(/\.[^/.]+$/, '')}.png`,
      displayName: file.name,
      status: 'loading',
      originalSrc: '',
      url: '',
      blob: null,
      width: 0,
      height: 0,
    }) - 1;
    const item = items.value[idx];

    try {
      const result = await engine.process(file);
      item.status = 'done';
      item.originalSrc = result.originalSrc;
      item.url = URL.createObjectURL(result.blob);
      item.blob = result.blob;
      item.width = result.width;
      item.height = result.height;
    } catch (err) {
      console.error(err);
      item.status = 'error';
    }
  }
}

function downloadOne(item) {
  const a = document.createElement('a');
  a.href = item.url;
  a.download = item.name;
  a.click();
}

async function downloadAll() {
  const done = doneItems.value;
  if (!done.length) return;
  const { default: JSZip } = await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm');
  const zip = new JSZip();
  done.forEach(item => zip.file(item.name, item.blob));
  const zipBlob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(zipBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Vire_${Date.now()}.zip`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function reset() {
  items.value.forEach(i => {
    if (i.url) URL.revokeObjectURL(i.url);
    if (i.originalSrc) URL.revokeObjectURL(i.originalSrc);
  });
  items.value = [];
  if (fileInput.value) fileInput.value.value = '';
}
</script>

<template>
  <div>
    <!-- Upload -->
    <div v-if="!hasResults">
      <div
        class="elevation-2 p-10 text-center cursor-pointer transition-all duration-300"
        :class="dragOver ? 'border-caramel-400 bg-caramel-400/5 scale-[1.01]' : 'hover:border-coffee-hover'"
        role="button" tabindex="0"
        @click="openPicker" @keydown.enter="openPicker"
        @dragover.prevent="dragOver = true" @dragenter.prevent="dragOver = true"
        @dragleave.prevent="dragOver = false" @drop.prevent="onDrop"
      >
        <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-coffee-surface border border-coffee-border flex items-center justify-center shadow-md-dark">
          <iconify-icon icon="ph:upload-simple-bold" class="text-2xl text-caramel-400" />
        </div>
        <p class="text-base font-bold text-coffee-text mb-1">Drop images here or click to browse</p>
        <p class="text-sm text-coffee-muted">PNG, JPG, WebP &mdash; multiple files supported</p>
      </div>
      <input ref="fileInput" type="file" accept="image/*" multiple class="hidden" @change="onChange" />
    </div>

    <!-- Results -->
    <div v-else class="space-y-4 animate-fade-in">
      <div v-for="(item, i) in items" :key="i" class="elevation-2 overflow-hidden">
        <!-- header -->
        <div class="flex items-center justify-between px-5 py-3.5 border-b border-coffee-border">
          <div class="flex items-center gap-2.5">
            <span v-if="item.status === 'done'" class="w-2.5 h-2.5 rounded-full bg-caramel-400" />
            <span v-else-if="item.status === 'error'" class="w-2.5 h-2.5 rounded-full bg-red-400" />
            <span v-else class="w-2.5 h-2.5 rounded-full bg-caramel-400 animate-pulse" />
            <span class="text-sm font-semibold text-coffee-text">{{ item.displayName }}</span>
          </div>
          <span v-if="item.status === 'done'" class="text-xs text-coffee-muted">{{ item.width }}&times;{{ item.height }}</span>
          <span v-else-if="item.status === 'error'" class="text-xs text-red-400">Failed</span>
          <span v-else class="text-xs text-caramel-400">Processing&hellip;</span>
        </div>

        <!-- images -->
        <div class="grid grid-cols-1 md:grid-cols-2">
          <div class="p-5 border-b md:border-b-0 md:border-r border-coffee-border">
            <p class="text-[10px] font-bold uppercase tracking-widest text-coffee-muted mb-3">Original</p>
            <div class="checker rounded-xl overflow-hidden flex justify-center h-56">
              <img v-if="item.originalSrc" :src="item.originalSrc" class="max-h-full object-contain" />
              <div v-else class="flex items-center justify-center">
                <div class="w-6 h-6 border-2 border-caramel-400/20 border-t-caramel-400 rounded-full animate-spin" />
              </div>
            </div>
          </div>
          <div class="p-5">
            <p class="text-[10px] font-bold uppercase tracking-widest text-coffee-muted mb-3">Cleaned</p>
            <div class="checker rounded-xl overflow-hidden flex justify-center h-56">
              <img v-if="item.status === 'done'" :src="item.url" class="max-h-full object-contain" />
              <p v-else-if="item.status === 'error'" class="text-sm text-red-400 self-center">Processing failed</p>
              <p v-else class="text-sm text-caramel-400 self-center">Removing watermark&hellip;</p>
            </div>
          </div>
        </div>

        <!-- download -->
        <div v-if="item.status === 'done'" class="px-5 py-3.5 border-t border-coffee-border flex justify-end">
          <button @click="downloadOne(item)" class="btn-primary ripple flex items-center gap-2">
            <iconify-icon icon="ph:download-simple-bold" width="16" /> Download PNG
          </button>
        </div>
      </div>

      <!-- actions -->
      <div v-if="doneItems.length > 1" class="flex justify-center gap-3 pt-3">
        <button @click="downloadAll" class="btn-primary ripple flex items-center gap-2">
          <iconify-icon icon="ph:file-zip-bold" width="18" /> Download All (ZIP)
        </button>
        <button @click="reset" class="btn-outline">Process new images</button>
      </div>
      <div v-else class="flex justify-center pt-3">
        <button @click="reset" class="btn-outline">Process another</button>
      </div>
    </div>
  </div>
</template>
