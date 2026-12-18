<script setup lang="ts">
import OptionsDefault from "./Options_Default.vue";
import CompositionDefault from "./Composition_Default.vue";
</script>
<template>
  <!-- 두 판이 같은 스토어를 쓴다 → 한쪽에서 담으면 양쪽 다 바뀐다 -->
  <OptionsDefault />
  <hr/>
  <CompositionDefault />
</template>
