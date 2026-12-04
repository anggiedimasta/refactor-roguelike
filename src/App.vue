<template>
  <main class="min-h-screen bg-zinc-950 text-zinc-100 p-4" @keydown="onKey">
    <button class="fixed bottom-2 left-2 text-xs px-2 py-1 rounded bg-zinc-800 z-10" @click="toggleMute">
      {{ muted ? 'Unmute' : 'Mute' }}
    </button>
    <div v-if="phase === 'title'" class="relative z-10 text-center space-y-4 mt-20">
      <h1 class="text-4xl font-bold">Refactor Roguelike</h1>
      <p class="text-zinc-400">Fix the smell. Keep your lives.</p>
      <p class="text-zinc-500 text-sm">Best: {{ bestScore }}</p>
      <button class="px-6 py-3 rounded bg-zinc-800" @click="start">Start run</button>
      <p class="text-xs text-zinc-600">Keys 1/2/3 to pick, Enter to continue</p>
    </div>
    <Transition name="room" mode="out-in">
      <div v-if="phase === 'playing' && currentRoom" key="play" class="relative z-10 space-y-4" :class="flashClass">
        <div class="flex justify-between text-sm text-zinc-400">
          <span>Lives: {{ lives }}</span>
          <span>Score: {{ totalScore }}</span>
          <span>Time: {{ timeLeft }}</span>
        </div>
        <RoomView :room="currentRoom" @select="selectOption" />
        <p v-if="lastResult" class="text-sm">
          {{ lastResult.correct ? 'Correct' : 'Wrong' }} (+{{ lastResult.points }})
        </p>
      </div>
      <div v-else-if="phase === 'feedback' && lastRoom" key="feedback" class="relative z-10 space-y-4">
        <FeedbackPanel
          :room="lastRoom"
          :correct="lastResult?.correct ?? false"
          :points="lastResult?.points ?? 0"
          @continue="continueRun"
        />
      </div>
      <div v-else-if="phase === 'over'" key="over" class="relative z-10 text-center space-y-4 mt-20">
        <h1 class="text-3xl font-bold">Game Over</h1>
        <p>Score: {{ totalScore }}</p>
        <p>Best: {{ bestScore }}</p>
        <button class="px-4 py-2 rounded bg-zinc-800" @click="reset">Play again</button>
      </div>
    </Transition>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, watch } from 'vue';
import FeedbackPanel from '@/components/FeedbackPanel.vue';
import RoomView from '@/components/RoomView.vue';
import { useGame } from '@/composables/useGame';
import { useSound } from '@/composables/useSound';

const {
  lives,
  totalScore,
  phase,
  currentRoom,
  lastResult,
  lastRoom,
  bestScore,
  timeLeft,
  selectOption,
  continueRun,
  start,
  reset,
} = useGame();

const { muted, setMuted, correct, wrong, gameOver } = useSound();

const flashClass = computed(() => {
  if (!lastResult.value) return '';
  return lastResult.value.correct ? 'flash-correct' : 'flash-wrong';
});

function toggleMute() {
  setMuted(!muted.value);
}

watch(lastResult, (r) => {
  if (!r) return;
  if (r.correct) correct();
  else wrong();
});

watch(phase, (p) => {
  if (p === 'over') gameOver();
});

function onKey(e: KeyboardEvent) {
  if (phase.value === 'title' && (e.key === 'Enter' || e.key === ' ')) {
    start();
    return;
  }
  if (phase.value === 'playing' && currentRoom.value) {
    const idx = Number(e.key) - 1;
    if (idx >= 0 && idx < currentRoom.value.options.length) {
      selectOption(currentRoom.value.options[idx].id);
    }
  }
  if (phase.value === 'feedback' && e.key === 'Enter') {
    continueRun();
  }
  if (phase.value === 'over' && e.key === 'Enter') {
    reset();
  }
}

onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>

<style scoped>
.flash-correct {
  animation: flashGreen 0.4s;
}
.flash-wrong {
  animation: flashRed 0.4s;
}
@keyframes flashGreen {
  0% {
    background: #14532d33;
  }
  100% {
    background: transparent;
  }
}
@keyframes flashRed {
  0% {
    background: #7f1d1d33;
  }
  100% {
    background: transparent;
  }
}
.room-enter-active,
.room-leave-active {
  transition: opacity 0.2s ease;
}
.room-enter-from,
.room-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .flash-correct,
  .flash-wrong {
    animation: none;
  }
  .room-enter-active,
  .room-leave-active {
    transition: none;
  }
}
</style>
EOF
bun run typecheck 2>&1 | tail -2 && bunx biome check --write . 2>&1 | tail -2 && bun run lint 2>&1 | tail -2 && bun run build >/dev/null 2>&1 && echo "BUILD OK" && rm -rf dist