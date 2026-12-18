<script lang="ts">
import { defineComponent } from "vue";
import OptionsTimer from "./Options_Timer.vue";

export default defineComponent({
  name: "OptionsDefault",
  components: { OptionsTimer },
  data() {
    return {
      showTimer: true,
      users: [] as string[],
      isLoading: true,
      count: 0,
      messages: ["메시지 1", "메시지 2", "메시지 3"],
      boxWidth: 0,
    };
  },
  mounted() {
    console.log("[옵션] mounted");
    // 화면이 뜨면 데이터 불러오기 (1초 뒤 응답이 오는 API라고 가정)
    setTimeout(() => {
      this.users = ["하루", "루비"];
      this.isLoading = false;
    }, 1000);
    // $refs는 mounted 이후에 쓸 수 있다
    (this.$refs.nameInput as HTMLInputElement).focus();
  },
  updated() {
    // 상태가 바뀌어 화면이 다시 그려진 뒤 (자주 쓰지는 않는다)
    console.log("[옵션] updated");
  },
  methods: {
    focusInput() {
      (this.$refs.nameInput as HTMLInputElement).focus();
    },
    async addMessage() {
      this.messages.push(`메시지 ${this.messages.length + 1}`);
      // 새 메시지가 화면에 그려질 때까지 기다린 뒤 스크롤
      await this.$nextTick();
      const box = this.$refs.messageBox as HTMLDivElement;
      box.scrollTop = box.scrollHeight;
    },
    measureWidth() {
      this.boxWidth = (this.$refs.messageBox as HTMLDivElement).offsetWidth;
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>라이프사이클</h2>
    <!-- F12 콘솔을 열고 보면서 버튼을 눌러 보기 -->

    <section>
        <h3>mounted - 화면이 뜨면 데이터 불러오기</h3>
        <p v-if="isLoading">불러오는 중...</p>
        <ul v-else>
            <li v-for="user in users" :key="user">{{ user }}</li>
        </ul>
    </section>

    <section>
        <h3>mounted / beforeUnmount - 타이머 시작과 정리</h3>
        <button @click="showTimer = !showTimer">타이머 {{ showTimer ? "없애기" : "만들기" }}</button>
        <!-- v-if가 false가 되면 자식 컴포넌트가 사라진다(unmount) -->
        <OptionsTimer v-if="showTimer" />
    </section>

    <section>
        <h3>updated</h3>
        <button @click="count++">count: {{ count }}</button>
    </section>

    <h2>$refs - 태그 직접 다루기</h2>

    <section>
        <h3>focus</h3>
        <!-- 화면이 뜨면 이 입력칸에 커서가 자동으로 들어간다 -->
        <input ref="nameInput" placeholder="자동 포커스" />
        <button @click="focusInput">다시 포커스</button>
    </section>

    <section>
        <h3>scroll ($nextTick)</h3>
        <div ref="messageBox" class="message-box">
            <p v-for="message in messages" :key="message">{{ message }}</p>
        </div>
        <button @click="addMessage">메시지 추가</button>
    </section>

    <section>
        <h3>크기 재기</h3>
        <button @click="measureWidth">위 메시지 박스 너비 재기</button>
        <p>너비: {{ boxWidth }}px</p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}

.message-box {
    width: 300px;
    height: 100px;
    overflow-y: auto;
    border: 1px solid #ccc;
}
</style>
