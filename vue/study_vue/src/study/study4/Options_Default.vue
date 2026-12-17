<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "OptionsDefault",
  data() {
    return {
      price: 10000,
      quantity: 3,
      firstName: "박",
      lastName: "하루",
      keyword: "",
      fruits: ["사과", "바나나", "딸기", "블루베리"],
      other: 0,
      search: "",
      searchLog: [] as string[],
      user: { name: "루비", age: 3 },
      userLog: "",
      immediateLog: "",
    };
  },
  // 계산된 속성: 다른 데이터로부터 계산한 값 (결과를 기억해 둔다)
  computed: {
    total(): number {
      console.log("[옵션] computed total 계산");
      return this.price * this.quantity;
    },
    fullName(): string {
      return this.firstName + this.lastName;
    },
    filteredFruits(): string[] {
      return this.fruits.filter((fruit) => fruit.includes(this.keyword));
    },
  },
  methods: {
    getTotal(): number {
      console.log("[옵션] method getTotal 실행");
      return this.price * this.quantity;
    },
  },
  // 감시자: 데이터가 바뀌면 할 일을 실행한다 (값을 만들지 않는다)
  watch: {
    search(newValue: string, oldValue: string) {
      this.searchLog.push(`'${oldValue}' → '${newValue}'`);
    },
    // 객체 안쪽 값까지 감시하려면 deep
    user: {
      handler(newValue: { name: string; age: number }) {
        this.userLog = `user 바뀜: ${newValue.name}, ${newValue.age}살`;
      },
      deep: true,
    },
    // 처음 화면이 뜰 때도 한 번 실행하려면 immediate
    quantity: {
      handler(newValue: number) {
        this.immediateLog = `quantity = ${newValue}`;
      },
      immediate: true,
    },
  },
});
</script>
<template>
    <h1>옵션 API</h1>

    <h2>계산된 속성 (computed)</h2>

    <section>
        <h3>합계 계산</h3>
        <p>가격 <input v-model.number="price" /></p>
        <p>수량 <input v-model.number="quantity" /></p>
        <p>합계: {{ total }}</p>
    </section>

    <section>
        <h3>문자열 합치기</h3>
        <input v-model="firstName" /> <input v-model="lastName" />
        <p>fullName: {{ fullName }}</p>
    </section>

    <section>
        <h3>목록 필터링</h3>
        <input v-model="keyword" placeholder="과일 검색" />
        <ul>
            <li v-for="fruit in filteredFruits" :key="fruit">{{ fruit }}</li>
        </ul>
    </section>

    <section>
        <h3>computed vs method (캐싱)</h3>
        <!-- F12 콘솔을 열고 아래 버튼을 눌러 보면 method만 다시 실행된다 -->
        <p>computed: {{ total }}</p>
        <p>method: {{ getTotal() }}</p>
        <button @click="other++">상관없는 값 바꾸기 ({{ other }})</button>
    </section>

    <h2>감시자 (watch)</h2>

    <section>
        <h3>기본 watch</h3>
        <input v-model="search" placeholder="입력해 보기" />
        <ul>
            <li v-for="(log, index) in searchLog" :key="index">{{ log }}</li>
        </ul>
    </section>

    <section>
        <h3>deep (객체 안쪽 감시)</h3>
        <button @click="user.age++">루비 나이 +1</button>
        <p>{{ userLog }}</p>
    </section>

    <section>
        <h3>immediate (처음에도 실행)</h3>
        <!-- 위 합계 예제의 수량을 바꿔 보면 같이 바뀐다 -->
        <p>{{ immediateLog }}</p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
