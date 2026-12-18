<script setup lang="ts"></script>
<template>
  <!-- 이 단원은 화면 이동이 주제라서 두 판을 주소로 나눴다 -->
  <RouterLink to="/study10/options">옵션 API</RouterLink> |
  <RouterLink to="/study10/composition">컴포지션 API</RouterLink>
  <hr/>
  <!-- 자식 라우트(options, composition)가 여기에 그려진다 -->
  <RouterView />
</template>
