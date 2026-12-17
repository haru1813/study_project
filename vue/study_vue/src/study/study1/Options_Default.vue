<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsDefault",
  // 데이터 정의하기
  data() {
    return {
      name: "루비",
      age: 20,
      message: "<p>안녕하세요</p>",
      className : "red-color",
      isVisible: true,
      score: 60,
      isShown: true,
      fruits: ["사과", "바나나", "딸기"],
      users: [
        { id: 1, name: "하루" },
        { id: 2, name: "루비" },
      ],
    };
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>데이터 보간</h2>

    <section>
        <h3>텍스트 보간</h3>
        <p>이름: {{ name }}</p>
        <p>나이: {{ age }}</p>
    </section>

    <section>
        <h3>자바스크립트 표현식</h3>
        <p>나이 + 10: {{ age + 10 }}</p>
    </section>

    <h2>디렉티브 - 뷰에서만 사용하는 문법</h2>

    <section>
        <h3>v-html</h3>
        <p v-html="message"></p>
    </section>

    <section>
        <h3>v-text</h3>
        <p v-text="message"></p>
    </section>

    <section>
        <h3>v-pre</h3>
        <p v-pre>{{ message }}</p>
    </section>

    <section>
        <h3>v-bind</h3>
        <p :class="className">이것은 빨간색입니다.</p>
    </section>

    <section>
        <h3>v-if</h3>
        <!-- 조건이 false면 태그 자체가 화면(DOM)에서 사라진다 -->
        <button @click="isVisible = !isVisible">보이기/숨기기</button>
        <p v-if="isVisible">지금 보입니다.</p>
    </section>

    <section>
        <h3>v-if / v-else-if / v-else</h3>
        <!-- 반드시 바로 붙어 있는 형제 태그여야 한다 -->
        <p v-if="score >= 90">A 학점</p>
        <p v-else-if="score >= 80">B 학점</p>
        <p v-else>C 학점</p>
    </section>

    <section>
        <h3>v-show</h3>
        <!-- 태그는 그대로 두고 style="display: none"으로 숨긴다 -->
        <button @click="isShown = !isShown">보이기/숨기기</button>
        <p v-show="isShown">지금 보입니다.</p>
    </section>

    <section>
        <h3>v-cloak</h3>
        <!-- Vue가 화면을 다 그리기 전까지 {{ }}가 날것으로 보이는 것을 막는다 -->
        <p v-cloak>{{ name }}</p>
    </section>

    <section>
        <h3>v-for (배열)</h3>
        <ul>
            <li v-for="(fruit, index) in fruits" :key="index">{{ index }}: {{ fruit }}</li>
        </ul>
    </section>

    <section>
        <h3>v-for (객체 배열)</h3>
        <!-- key에는 겹치지 않는 고유한 값(id)을 넣는다 -->
        <ul>
            <li v-for="user in users" :key="user.id">{{ user.id }} - {{ user.name }}</li>
        </ul>
    </section>
</template>
<style scoped>
.red-color {
    color: red;
}

[v-cloak] {
    display: none;
}

section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
