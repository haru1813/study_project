<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsItem",
});
</script>
<template>
    <!-- :id(\d+) 라서 여기엔 숫자만 들어온다 -->
    <h3>{{ $route.params.id }}번 글</h3>
</template>
