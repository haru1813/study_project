<script lang="ts">
import { defineComponent } from "vue";
import "./external.css";

export default defineComponent({
  name: "OptionsDefault",
  data() {
    return {
      fontSize: 16,
      isActive: false,
      hasError: false,
      textColor: "green",
    };
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>인라인 스타일</h2>

    <section>
        <h3>style 속성</h3>
        <p style="color: orange; font-weight: bold;">HTML처럼 태그에 직접 쓴다</p>
    </section>

    <section>
        <h3>:style 바인딩</h3>
        <!-- 객체로 넘기고, 속성 이름은 camelCase (font-size → fontSize) -->
        <p :style="{ fontSize: fontSize + 'px' }">글자 크기 {{ fontSize }}px</p>
        <button @click="fontSize += 2">크게</button>
        <button @click="fontSize -= 2">작게</button>
    </section>

    <h2>내부 스타일 (&lt;style&gt; 태그)</h2>

    <section>
        <h3>&lt;style&gt; (전역)</h3>
        <!-- scoped가 없으면 다른 컴포넌트에도 적용된다 -->
        <p class="study5-global">전역 스타일 - 빨간 밑줄</p>
    </section>

    <section>
        <h3>&lt;style scoped&gt;</h3>
        <!-- 이 컴포넌트 안에서만 적용된다 -->
        <p class="scoped-text">scoped 스타일 - 초록 배경</p>
    </section>

    <section>
        <h3>CSS 안에서 v-bind()</h3>
        <!-- 아래 style 태그의 color: v-bind(textColor) 가 data 값을 쓴다 -->
        <p class="bind-text">글자색: {{ textColor }}</p>
        <button @click="textColor = textColor === 'green' ? 'crimson' : 'green'">색 바꾸기</button>
    </section>

    <h2>외부 스타일 (CSS 파일)</h2>

    <section>
        <h3>import "./external.css"</h3>
        <p class="study5-external">외부 파일 - 파란 글자 (전역)</p>
    </section>

    <section>
        <h3>&lt;style src="..." scoped&gt;</h3>
        <p class="external-scoped">외부 파일 - 보라 글자 (scoped)</p>
    </section>

    <h2>상태에 따라 class 바꾸기</h2>

    <section>
        <h3>:class 객체</h3>
        <!-- 값이 true인 클래스만 붙는다 -->
        <p :class="{ active: isActive, error: hasError }">isActive: {{ isActive }}, hasError: {{ hasError }}</p>
        <button @click="isActive = !isActive">active 토글</button>
        <button @click="hasError = !hasError">error 토글</button>
    </section>

    <section>
        <h3>:class 배열 + 일반 class</h3>
        <!-- 일반 class와 :class는 합쳐진다 -->
        <p class="scoped-text" :class="[isActive ? 'active' : '']">class 두 개 합치기</p>
    </section>
</template>

<!-- 전역 스타일: 다른 화면과 겹치지 않게 study5- 를 붙였다 -->
<style>
.study5-global {
    text-decoration: underline red;
}
</style>

<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}

.scoped-text {
    background: #e6ffe6;
}

.bind-text {
    color: v-bind(textColor);
}

.active {
    font-weight: bold;
    color: blue;
}

.error {
    border: 1px solid red;
}
</style>

<style src="./external-scoped.css" scoped></style>
