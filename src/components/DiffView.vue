<script setup lang="ts">
const props = defineProps<{ diff: string }>();

const lines = props.diff.split('\n');
</script>

<template>
  <pre class="text-xs overflow-auto rounded border border-zinc-800 p-2"><code><span
    v-for="(line, i) in lines"
    :key="i"
    :class="line.startsWith('+') ? 'text-green-400' : line.startsWith('-') ? 'text-red-400' : 'text-zinc-400'"
  >{{ line }}
</span></code></pre>
</template>
