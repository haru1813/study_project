<script setup lang="ts">
import { ref, computed, watch } from "vue";

const price = ref(10000);
const quantity = ref(3);
const firstName = ref("박");
const lastName = ref("하루");
const keyword = ref("");
const fruits = ref(["사과", "바나나", "딸기", "블루베리"]);
const other = ref(0);
const search = ref("");
const searchLog = ref<string[]>([]);
const user = ref({ name: "루비", age: 3 });
const userLog = ref("");
const immediateLog = ref("");

// 계산된 속성: computed(() => 계산식)
const total = computed(() => {
  console.log("[컴포지션] computed total 계산");
  return price.value * quantity.value;
});

const fullName = computed(() => firstName.value + lastName.value);

const filteredFruits = computed(() =>
  fruits.value.filter((fruit) => fruit.includes(keyword.value)),
);

function getTotal() {
  console.log("[컴포지션] method getTotal 실행");
  return price.value * quantity.value;
}

// 감시자: watch(감시할 대상, (새 값, 이전 값) => 할 일)
watch(search, (newValue, oldValue) => {
  searchLog.value.push(`'${oldValue}' → '${newValue}'`);
});

// 객체 안쪽 값까지 감시하려면 deep
watch(
  user,
  (newValue) => {
    userLog.value = `user 바뀜: ${newValue.name}, ${newValue.age}살`;
  },
  { deep: true },
);

// 처음 화면이 뜰 때도 한 번 실행하려면 immediate
watch(
  quantity,
  (newValue) => {
    immediateLog.value = `quantity = ${newValue}`;
  },
  { immediate: true },
);
</script>
<template>
    <h1>컴포지션 API</h1>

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
