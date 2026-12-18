import { useState } from 'react'
import type { FormEvent, KeyboardEvent, MouseEvent } from 'react'

function FunctionDefault() {
  const [count, setCount] = useState(0)
  const [greeting, setGreeting] = useState('')
  const [clickedTag, setClickedTag] = useState('')
  const [log, setLog] = useState('')
  const [onceCount, setOnceCount] = useState(0)
  const [isHover, setIsHover] = useState(false)

  function increase() {
    setCount(count + 1)
  }

  function greet(name: string) {
    setGreeting(`안녕하세요, ${name}님`)
  }

  // 함수만 넘기면 첫 번째 인자로 이벤트 객체가 들어온다
  function showTag(event: MouseEvent<HTMLButtonElement>) {
    setClickedTag((event.target as HTMLElement).tagName)
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault() // 수식어가 없어서 직접 호출 (.prevent)
    setLog('폼 제출 (페이지 새로고침 없음)')
  }

  function clickParent() {
    setLog('부모 클릭')
  }

  function clickChild(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation() // 직접 호출 (.stop)
    setLog('자식 클릭')
  }

  function clickOnce() {
    if (onceCount > 0) return // .once 도 없어서 직접 막는다
    setOnceCount(onceCount + 1)
  }

  function search(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return // 키 수식어(.enter)도 직접 확인
    setLog(`검색: ${event.currentTarget.value}`)
  }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>이벤트 - onClick (camelCase)</h2>

      <section>
        <h3>onClick</h3>
        {/* 화살표 함수 안에 바로 코드 */}
        <button onClick={() => setCount(count + 1)}>onClick</button>
        <p>count: {count}</p>
      </section>

      <section>
        <h3>함수 연결</h3>
        {/* 괄호 없이 함수 이름만 넘긴다. increase() 로 쓰면 그리는 순간 바로 실행돼 버린다 */}
        <button onClick={increase}>increase</button>
        <p>count: {count}</p>
      </section>

      <section>
        <h3>인자 전달</h3>
        {/* 인자가 있으면 화살표 함수로 한 번 감싼다 */}
        <button onClick={() => greet('하루')}>하루</button>
        <button onClick={() => greet('루비')}>루비</button>
        <p>{greeting}</p>
      </section>

      <section>
        <h3>이벤트 객체</h3>
        <button onClick={showTag}>클릭한 태그 이름 보기</button>
        <p>{clickedTag}</p>
      </section>

      <h2>수식어 대신 직접 호출</h2>

      <section>
        <h3>preventDefault (.prevent)</h3>
        <form onSubmit={submitForm}>
          <button>제출</button>
        </form>
        <p>{log}</p>
      </section>

      <section>
        <h3>stopPropagation (.stop)</h3>
        <div onClick={clickParent}>
          부모 영역
          <button onClick={clickChild}>자식 버튼</button>
        </div>
        <p>{log}</p>
      </section>

      <section>
        <h3>한 번만 (.once)</h3>
        <button onClick={clickOnce}>한 번만 동작</button>
        <p>onceCount: {onceCount}</p>
      </section>

      <section>
        <h3>키 확인 (.enter)</h3>
        <input onKeyUp={search} placeholder="입력 후 엔터" />
        <p>{log}</p>
      </section>

      <section>
        <h3>마우스 이벤트</h3>
        <p onMouseEnter={() => setIsHover(true)} onMouseLeave={() => setIsHover(false)}>
          {isHover ? '마우스가 올라와 있음' : '여기에 마우스를 올려 보세요'}
        </p>
      </section>
    </>
  )
}

export default FunctionDefault
