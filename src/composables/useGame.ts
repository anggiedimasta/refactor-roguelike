import { computed, ref } from 'vue';
import { rooms } from '@/../content/rooms/js/index';
import { score } from '@/lib/scoring';
import { shuffle } from '@/lib/shuffle';
import type { Room } from '@/types/room';

const BEST_KEY = 'refactor-roguelike:best';
const ROOM_TIME = 30;

function loadBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY) ?? 0);
  } catch {
    return 0;
  }
}

export function useGame() {
  const seed = ref(Date.now());
  const timeLeft = ref(ROOM_TIME);
  const pool = ref<Room[]>(shuffle([...rooms], seed.value));
  const index = ref(0);
  const lives = ref(3);
  const totalScore = ref(0);
  const phase = ref<'title' | 'playing' | 'feedback' | 'over'>('title');
  const lastResult = ref<{ correct: boolean; points: number } | null>(null);
  const lastRoom = ref<Room | null>(null);
  const bestScore = ref(loadBest());
  let timer: number | null = null;

  const currentRoom = computed(() => pool.value[index.value] ?? null);

  function stopTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function startTimer() {
    stopTimer();
    timeLeft.value = ROOM_TIME;
    timer = setInterval(() => {
      timeLeft.value -= 1;
      if (timeLeft.value <= 0) {
        stopTimer();
        timeout();
      }
    }, 1000);
  }

  function finish() {
    stopTimer();
    phase.value = 'over';
    if (totalScore.value > bestScore.value) {
      bestScore.value = totalScore.value;
      try {
        localStorage.setItem(BEST_KEY, String(bestScore.value));
      } catch {
        // ignore
      }
    }
  }

  function selectOption(id: string, timedOut = false) {
    const room = currentRoom.value;
    if (!room || phase.value !== 'playing') return;
    stopTimer();
    const option = room.options.find((o: Room['options'][number]) => o.id === id);
    const correct = !timedOut && id === room.correct && (option?.tests_pass ?? false);
    const r = score({
      correct,
      testsPass: option?.tests_pass ?? false,
      diffLines: 0,
      seconds: ROOM_TIME - timeLeft.value,
      timeout: timedOut,
    });
    totalScore.value += r.points;
    lastResult.value = { correct, points: r.points };
    lastRoom.value = room;
    if (r.lifeDelta < 0) {
      lives.value += r.lifeDelta;
    }
    if (lives.value <= 0) {
      finish();
      return;
    }
    phase.value = 'feedback';
  }

  function timeout() {
    selectOption('', true);
  }

  function continueRun() {
    if (phase.value !== 'feedback') return;
    index.value += 1;
    if (index.value >= pool.value.length) {
      finish();
      return;
    }
    phase.value = 'playing';
    lastResult.value = null;
    lastRoom.value = null;
    startTimer();
  }

  function start() {
    seed.value = Date.now();
    pool.value = shuffle([...rooms], seed.value);
    index.value = 0;
    lives.value = 3;
    totalScore.value = 0;
    phase.value = 'playing';
    lastResult.value = null;
    lastRoom.value = null;
    timeLeft.value = ROOM_TIME;
    startTimer();
  }

  function reset() {
    start();
  }

  return {
    pool,
    index,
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
  };
}
