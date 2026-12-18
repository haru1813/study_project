# study_project

프론트엔드·백엔드 기술을 단원별로 다시 정리하며 공부하는 저장소입니다.
각 단원은 개념이 잘 보이도록 최소한의 코드로 작성했습니다.

## 구성

```
study_project
├─ vue
│  ├─ study_vue        단원별 예제 (옵션 API / 컴포지션 API 두 버전)
│  └─ practice_vue     직접 따라 쳐 보는 연습용 프로젝트
└─ react
   ├─ study_react      단원별 예제 (클래스형 / 함수형 컴포넌트 두 버전)
   └─ practice_react   직접 따라 쳐 보는 연습용 프로젝트
```

## study_vue 단원

| 단원 | 주제 | 내용 |
|---|---|---|
| study1 | 데이터 보간과 디렉티브 | `{{ }}`, `v-html`, `v-text`, `v-pre`, `v-bind`, `v-if`, `v-show`, `v-cloak`, `v-for` |
| study2 | 이벤트 | `v-on`(`@`), 메서드 연결, 인자 전달, 이벤트 객체, `.prevent` `.stop` `.once` `.enter` |
| study3 | 폼 입력 바인딩 | `v-model` (input, textarea, checkbox, radio, select), `.trim` `.number` `.lazy` |
| study4 | 계산된 속성과 감시자 | `computed`(캐싱), `watch`(`deep`, `immediate`) |
| study5 | 스타일 적용 | 인라인, `<style>` / `<style scoped>`, 외부 CSS, `:class`, `:style`, CSS `v-bind()` |
| study6 | 라이프사이클과 템플릿 ref | `mounted`, `beforeUnmount`, `updated`, `$refs`(focus, scroll, 크기 재기), `$nextTick` |
| study7 | props와 emit | 부모 → 자식(`props`, 기본값, 단방향), 자식 → 부모(`emit`) |
| study8 | 컴포넌트 간 접근 | `provide` / `inject`, `ref` + `defineExpose`(부모 → 자식), `$parent`(자식 → 부모, 비권장) |
| study9 | 슬롯 | 기본 슬롯, 슬롯 기본값, 이름 있는 슬롯(`#이름`), 범위 슬롯 |
| study10 | 라우터 기초 | 경로 파라미터(`:id`), 중첩 라우트(`children`), `RouterLink`(문자열 / 이름), `$route` / `$router`(`useRoute`, `useRouter`) |
| study11 | 라우터 응용 | 쿼리스트링(`query`), 네비게이션 가드(`beforeEach` + `meta`, `beforeRouteLeave` / `onBeforeRouteLeave`), 정규식 파라미터(`:id(\\d+)`), 404(`/:pathMatch(.*)*`) |
| study12 | Pinia | 옵션 스토어 / 셋업 스토어, `mapState` / `mapActions`, `storeToRefs`, 형제 컴포넌트 상태 공유 |

각 단원 폴더에는 같은 예제를 두 방식으로 작성했습니다.

- `Options_Default.vue` : 옵션 API (`data`, `methods`, `computed`, `watch`)
- `Composition_Default.vue` : 컴포지션 API (`<script setup>`, `ref`, `computed`, `watch`)

## study_react 단원

study_vue와 같은 주제를 React로 작성합니다.

| 단원 | 주제 | 내용 |
|---|---|---|
| study1 | JSX | `{ }` 보간, `dangerouslySetInnerHTML`, `className`, `&&` / 삼항 조건부 렌더링, `style`로 숨기기, `map` + `key`, Fragment |
| study2 | 이벤트 | `onClick`(camelCase), 함수 연결, 인자 전달(화살표 함수), 이벤트 객체, `preventDefault` / `stopPropagation` 직접 호출, `event.key`, 클래스형 메서드와 `this` |
| study3 | 폼 입력 (제어 컴포넌트) | `value` + `onChange` (input, textarea, checkbox, radio, select), 체크박스 배열, `trim` / `Number` 직접 처리, `onBlur` + `defaultValue`(비제어) |
| study4 | 계산된 값과 감시 | 변수 계산 / `useMemo`(캐싱), `useEffect` + 의존성 배열, 이벤트에서 처리 우선, 불변성(새 객체 교체), 클래스형 getter / `componentDidMount` / `componentDidUpdate` |
| study5 | 스타일 적용 | `style` 객체(camelCase, 숫자 px), 일반 CSS import(전역), CSS Modules(`.module.css`), CSS 변수(`--text-color`), 조건부 `className` 조합 |
| study6 | 라이프사이클과 ref | `useEffect`(`[]`, 정리 함수, 의존성 없음), `useRef`, StrictMode 두 번 실행, 클래스형 `componentDidMount` / `componentWillUnmount` / `createRef`, `setState` 콜백 |
| study7 | props와 콜백 props | props(구조분해 기본값, `defaultProps`, `{...user}`), 자식 → 부모는 함수를 props로 (`onIncrease`) |
| study8 | 컴포넌트 간 접근 | Context(`createContext`, `useContext`, `contextType`), `ref` + `useImperativeHandle`(부모 → 자식), `$parent` 없음 |
| study9 | children과 render props | `children`(기본 슬롯), `??` 기본값, 화면 조각 props(이름 있는 슬롯), render props(범위 슬롯) |
| study10 | 라우터 기초 | 중첩 라우트 + `<Outlet />`, `Link`(절대 / 상대 경로), `useParams`, `useLocation`, `useNavigate`, 클래스형은 함수형으로 감싸기 |
| study11 | 라우터 응용 (함수형만) | `useSearchParams`, 가드 컴포넌트(`RequireAuth` + `<Navigate>`), `<Outlet context>`, location `state`, 파라미터 직접 검사, 404(`*`) |
| study12 | 전역 상태 (zustand, 함수형만) | `create` + `set`(불변성), selector, getters 대신 계산, Provider 없이 공유 |

각 단원 폴더에는 같은 예제를 두 방식으로 작성했습니다.

- `Class_Default.tsx` : 클래스형 컴포넌트 (`Component` 상속, `render()`, `this.state`, `this.setState`)
- `Function_Default.tsx` : 함수형 컴포넌트 (`useState` 등 Hooks)

- study11부터는 함수형 컴포넌트만 작성했습니다. React Router와 zustand가 Hook 기반이라, 클래스형은 study10에서 함수형으로 감싸는 방법만 보여 줍니다.

## 기술 스택

- Vue 3, TypeScript, Vite
- Vue Router, Pinia
- React 19, React Router, zustand

## 실행 방법

Node.js 22.18 이상 또는 24.12 이상이 필요합니다.

```bash
cd vue/study_vue
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 에 접속하면 단원 목록이 나옵니다.
React는 `react/study_react` 폴더에서 같은 명령어로 실행합니다.
