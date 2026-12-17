<script setup lang="ts">
import { ref } from "vue";

// 옵션 API의 data()에 해당
// 빈 배열은 무엇이 들어갈지 몰라서 ref<string[]> 로 타입을 알려 준다
const name = ref("");
const manualName = ref("");
const memo = ref("");
const agree = ref(false);
const hobbies = ref<string[]>([]);
const gender = ref("");
const city = ref("");
const trimText = ref("");
const age = ref(0);
const lazyText = ref("");
</script>
<template>
    <h1>컴포지션 API</h1>

    <h2>v-model - 양방향 바인딩</h2>

    <section>
        <h3>input (text)</h3>
        <input v-model="name" placeholder="이름 입력" />
        <p>name: {{ name }}</p>
        <button @click="name = '루비'">코드에서 '루비'로 바꾸기</button>
    </section>

    <section>
        <h3>v-model 없이 직접 묶기</h3>
        <!-- v-model은 :value + @input 을 줄여 쓴 것이다 -->
        <input :value="manualName" @input="manualName = ($event.target as HTMLInputElement).value" />
        <p>manualName: {{ manualName }}</p>
    </section>

    <section>
        <h3>textarea</h3>
        <textarea v-model="memo"></textarea>
        <p>memo: {{ memo }}</p>
    </section>

    <section>
        <h3>checkbox (하나)</h3>
        <!-- 체크하면 true, 해제하면 false -->
        <label><input type="checkbox" v-model="agree" /> 약관 동의</label>
        <p>agree: {{ agree }}</p>
    </section>

    <section>
        <h3>checkbox (여러 개)</h3>
        <!-- 배열에 연결하면 체크한 value들이 배열로 들어간다 -->
        <label><input type="checkbox" value="게임" v-model="hobbies" /> 게임</label>
        <label><input type="checkbox" value="산책" v-model="hobbies" /> 산책</label>
        <label><input type="checkbox" value="팔씨름" v-model="hobbies" /> 팔씨름</label>
        <p>hobbies: {{ hobbies }}</p>
    </section>

    <section>
        <h3>radio</h3>
        <label><input type="radio" value="남" v-model="gender" /> 남</label>
        <label><input type="radio" value="여" v-model="gender" /> 여</label>
        <p>gender: {{ gender }}</p>
    </section>

    <section>
        <h3>select</h3>
        <select v-model="city">
            <option value="">선택하세요</option>
            <option value="서울">서울</option>
            <option value="인천">인천</option>
            <option value="경기">경기</option>
        </select>
        <p>city: {{ city }}</p>
    </section>

    <h2>v-model 수식어</h2>

    <section>
        <h3>.trim</h3>
        <!-- 앞뒤 공백을 지운다 -->
        <input v-model.trim="trimText" placeholder="  앞뒤에 공백 넣어 보기  " />
        <p>trimText: [{{ trimText }}]</p>
    </section>

    <section>
        <h3>.number</h3>
        <!-- 안 쓰면 숫자를 입력해도 문자열이 된다 -->
        <input v-model.number="age" />
        <p>age: {{ age }} / typeof: {{ typeof age }}</p>
    </section>

    <section>
        <h3>.lazy</h3>
        <!-- 칠 때마다가 아니라 입력칸을 벗어날 때(change) 반영된다 -->
        <input v-model.lazy="lazyText" />
        <p>lazyText: {{ lazyText }}</p>
    </section>
</template>
<style scoped>
section {
    border-left: 3px solid #ccc;
    padding-left: 12px;
    margin-bottom: 16px;
}
</style>
