<script setup lang="ts">
import type { Room } from '@/types/room';

const props = defineProps<{ room: Room; correct: boolean; points: number }>();
const emit = defineEmits<(e: 'continue') => void>();

const correctOption = props.room.options.find((o) => o.id === props.room.correct);
</script>

<template>
  <section class="max-w-3xl mx-auto p-4 space-y-4">
    <h2 class="text-xl font-bold">{{ correct ? 'Correct!' : 'Not quite' }} (+{{ points }})</h2>
    <p class="text-zinc-300">{{ room.explanation }}</p>
    <p v-if="correctOption" class="text-sm text-zinc-400">
      Correct refactor: {{ correctOption.label }}
    </p>
    <button class="px-4 py-2 rounded bg-zinc-800" @click="emit('continue')">Continue</button>
  </section>
</template>
