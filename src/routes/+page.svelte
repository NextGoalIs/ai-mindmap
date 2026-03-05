<script lang="ts">
  import MindMap from '$lib/MindMap.svelte';
</script>

<svelte:head>
  <title>AI 학습 오케스트레이션 마인드맵</title>
</svelte:head>

<main class="w-screen h-screen overflow-hidden m-0 p-0 font-sans">
  <MindMap />
</main>

<style>
  :global(body) {
    margin: 0;
    padding: 0;
    overflow: hidden; /* Prevent native scrollbars from pan/zoom */
  }
</style>
