<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsDefault",
  data() {
    return {
      count: 0,
      greeting: "",
      clickedTag: "",
      log: "",
      onceCount: 0,
      isHover: false,
    };
  },
  // 이벤트에서 부를 함수 정의하기
  methods: {
    increase() {
      this.count++;
    },
    greet(name: string) {
      this.greeting = `안녕하세요, ${name}님`;
    },
    showTag(event: MouseEvent) {
      this.clickedTag = (event.target as HTMLElement).tagName;
    },
    submitForm() {
      this.log = "폼 제출 (페이지 새로고침 없음)";
    },
    clickParent() {
      this.log = "부모 클릭";
    },
    clickChild() {
      this.log = "자식 클릭";
    },
    search(event: KeyboardEvent) {
      this.log = `검색: ${(event.target as HTMLInputElement).value}`;
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>이벤트 - v-on (@)</h2>

    <section>
        <h3>v-on:click</h3>
        <!-- v-on:click 과 @click 은 같은 뜻 -->
        <button v-on:click="count++">v-on:click</button>
        <button @click="count++">@click</button>
        <p>count: {{ count }}</p>
    </section>

    <section>
        <h3>메서드 연결</h3>
        <!-- 괄호 없이 이름만 쓰면 메서드를 연결한다 -->
        <button @click="increase">increase()</button>
        <p>count: {{ count }}</p>
    </section>

    <section>
        <h3>인자 전달</h3>
        <button @click="greet('하루')">하루</button>
        <button @click="greet('루비')">루비</button>
        <p>{{ greeting }}</p>
    </section>

    <section>
        <h3>이벤트 객체</h3>
        <!-- 괄호 없이 연결하면 첫 번째 인자로 이벤트 객체가 들어온다 -->
        <button @click="showTag">클릭한 태그 이름 보기</button>
        <p>{{ clickedTag }}</p>
    </section>

    <h2>이벤트 수식어</h2>

    <section>
        <h3>.prevent</h3>
        <!-- event.preventDefault() 와 같다 -->
        <form @submit.prevent="submitForm">
            <button>제출</button>
        </form>
        <p>{{ log }}</p>
    </section>

    <section>
        <h3>.stop</h3>
        <!-- event.stopPropagation() 와 같다: 부모로 이벤트가 올라가지 않는다 -->
        <div @click="clickParent">
            부모 영역
            <button @click.stop="clickChild">자식 버튼 (.stop)</button>
        </div>
        <p>{{ log }}</p>
    </section>

    <section>
        <h3>.once</h3>
        <button @click.once="onceCount++">한 번만 동작</button>
        <p>onceCount: {{ onceCount }}</p>
    </section>

    <section>
        <h3>키 수식어 (.enter)</h3>
        <input @keyup.enter="search" placeholder="입력 후 엔터" />
        <p>{{ log }}</p>
    </section>

    <section>
        <h3>마우스 이벤트</h3>
        <p @mouseenter="isHover = true" @mouseleave="isHover = false">
            {{ isHover ? "마우스가 올라와 있음" : "여기에 마우스를 올려 보세요" }}
        </p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
