<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { highlightCode } from '@/lib/highlight';
import type { Room } from '@/types/room';

const props = defineProps<{ room: Room }>();
const emit = defineEmits<(e: 'select', id: string) => void>();

const html = ref('');
function onSelect(id: string) {
  emit('select', id);
}
onMounted(async () => {
  html.value = await highlightCode(props.room.code, props.room.lang === 'js' ? 'js' : 'ts');
});

const spriteMap: Record<string, string> = {
  'long-method': '/sprites/monster/m_0_0.png',
  'duplicate-code': '/sprites/monster/m_0_1.png',
  'deep-nesting': '/sprites/monster/m_0_2.png',
  'magic-numbers': '/sprites/monster/m_1_0.png',
  'god-class': '/sprites/monster/m_1_1.png',
  'feature-envy': '/sprites/monster/m_1_2.png',
  'primitive-obsession': '/sprites/monster/m_2_0.png',
  'shotgun-surgery': '/sprites/monster/m_2_1.png',
  'speculative-generality': '/sprites/monster/m_2_2.png',
  'dead-code': '/sprites/monster/m_2_0.png',
};
const sprite = computed(() => spriteMap[props.room.smell] ?? '');
const options = computed(() => props.room.options);
</script>
<template>
  <section class="max-w-2xl mx-auto">
    <div class="bg-zinc-900/90 border border-zinc-700 rounded-2xl shadow-2xl p-6 space-y-4 backdrop-blur">
      <div class="flex justify-center">
        <img :src="sprite" alt="" class="w-20 h-20 drop-shadow-lg" />
      </div>
      <h2 class="text-2xl font-bold text-center">{{ room.title }}</h2>
      <p class="text-zinc-400 text-sm text-center uppercase tracking-wide">{{ room.smell }}</p>
      <div class="rounded-lg border border-zinc-800 overflow-auto bg-zinc-950/80 p-3" v-html="html" />
      <div class="grid gap-3">
        <button
          v-for="(opt, i) in options"
          :key="opt.id"
          class="group text-left px-4 py-3 rounded-xl border border-zinc-700 bg-zinc-800/60 hover:bg-zinc-700 hover:scale-[1.02] transition-all duration-150"
          @click="onSelect(opt.id)"
        >
          <span class="text-xs text-zinc-500 mr-2">{{ i + 1 }}.</span>
          <span class="font-medium">{{ opt.label }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
