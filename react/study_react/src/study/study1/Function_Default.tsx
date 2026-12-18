import { useState } from 'react'
import './Study1.css'

function FunctionDefault() {
  // 화면에 쓸 값 (바뀌지 않으면 그냥 변수)
  const name = '루비'
  const age = 20
  const message = '<p>안녕하세요</p>'
  const className = 'red-color'
  const score = 60
  const fruits = ['사과', '바나나', '딸기']
  const users = [
    { id: 1, name: '하루' },
    { id: 2, name: '루비' },
  ]

  // 바뀌면 화면이 다시 그려져야 하는 값 → useState (Vue의 ref)
  const [isVisible, setIsVisible] = useState(true)
  const [isShown, setIsShown] = useState(true)

  // if / else if / else 는 JSX 안에 못 쓴다 → 밖에서 미리 계산
  let grade
  if (score >= 90) grade = 'A'
  else if (score >= 80) grade = 'B'
  else grade = 'C'

  return (
    // 최상위 태그는 하나 → 빈 태그 <></> (Fragment)로 감싼다
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>보간 - {'{ }'} 한 겹</h2>

      <section>
        <h3>텍스트 보간</h3>
        <p>이름: {name}</p>
        <p>나이: {age}</p>
      </section>

      <section>
        <h3>자바스크립트 표현식</h3>
        <p>나이 + 10: {age + 10}</p>
      </section>

      <section>
        <h3>HTML 그대로 넣기 (v-html)</h3>
        {/* 이름부터 위험하다고 경고: 사용자 입력은 넣지 말 것 */}
        <div dangerouslySetInnerHTML={{ __html: message }} />
      </section>

      <section>
        <h3>문자 그대로 (v-text)</h3>
        {/* 기본이 문자 그대로 출력 → 태그가 글자로 보인다 */}
        <p>{message}</p>
      </section>

      <h2>속성 바인딩 (v-bind)</h2>

      <section>
        <h3>className</h3>
        {/* class는 JS 예약어라 className */}
        <p className={className}>이것은 빨간색입니다.</p>
      </section>

      <h2>조건부 렌더링 (v-if)</h2>

      <section>
        <h3>&&</h3>
        {/* false면 아예 안 그린다 (DOM에서 사라짐) */}
        <button onClick={() => setIsVisible(!isVisible)}>보이기/숨기기</button>
        {isVisible && <p>지금 보입니다.</p>}
      </section>

      <section>
        <h3>삼항 연산자 (v-if / v-else)</h3>
        <p>{score >= 60 ? '합격' : '불합격'}</p>
      </section>

      <section>
        <h3>if / else if / else (v-else-if)</h3>
        <p>{grade} 학점</p>
      </section>

      <section>
        <h3>style로 숨기기 (v-show)</h3>
        {/* 태그는 그대로 두고 display: none */}
        <button onClick={() => setIsShown(!isShown)}>보이기/숨기기</button>
        <p style={{ display: isShown ? '' : 'none' }}>지금 보입니다.</p>
      </section>

      <h2>목록 렌더링 (v-for)</h2>

      <section>
        <h3>배열 map</h3>
        <ul>
          {fruits.map((fruit, index) => (
            <li key={index}>
              {index}: {fruit}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3>객체 배열 map</h3>
        {/* key에는 겹치지 않는 고유한 값(id)을 넣는다 */}
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              {user.id} - {user.name}
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default FunctionDefault
