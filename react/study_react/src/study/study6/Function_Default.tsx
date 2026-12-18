import { useEffect, useRef, useState } from 'react'
import FunctionTimer from './Function_Timer'
import styles from './Study6.module.css'

function FunctionDefault() {
  const [showTimer, setShowTimer] = useState(true)
  const [users, setUsers] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [count, setCount] = useState(0)
  const [messages, setMessages] = useState(['메시지 1', '메시지 2', '메시지 3'])
  const [boxWidth, setBoxWidth] = useState(0)

  // useRef: 태그를 담는 상자. ref={nameInput} 으로 연결하면 nameInput.current 에 태그가 들어온다
  const nameInput = useRef<HTMLInputElement>(null)
  const messageBox = useRef<HTMLDivElement>(null)

  // [] : 처음 한 번 (mounted)
  useEffect(() => {
    console.log('[함수형] mounted')
    // 화면이 뜨면 데이터 불러오기 (1초 뒤 응답이 오는 API라고 가정)
    const loadingId = setTimeout(() => {
      setUsers(['하루', '루비'])
      setIsLoading(false)
    }, 1000)
    // ref는 화면에 붙은 뒤(effect 안)부터 쓸 수 있다
    nameInput.current?.focus()

    return () => clearTimeout(loadingId)
  }, [])

  // 의존성 배열이 없으면 그릴 때마다 실행 (updated, 자주 쓰지는 않는다)
  useEffect(() => {
    console.log('[함수형] updated')
  })

  // messages가 바뀌어 화면에 그려진 뒤 실행 → $nextTick 이 필요 없다
  useEffect(() => {
    if (messageBox.current) {
      messageBox.current.scrollTop = messageBox.current.scrollHeight
    }
  }, [messages])

  function focusInput() {
    nameInput.current?.focus()
  }

  function addMessage() {
    setMessages([...messages, `메시지 ${messages.length + 1}`])
  }

  function measureWidth() {
    setBoxWidth(messageBox.current?.offsetWidth ?? 0)
  }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>라이프사이클 (useEffect)</h2>
      {/* F12 콘솔을 열고 보면서 버튼을 눌러 보기 */}

      <section>
        <h3>mounted - 화면이 뜨면 데이터 불러오기</h3>
        {isLoading ? (
          <p>불러오는 중...</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user}>{user}</li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3>mounted / 정리 함수 - 타이머 시작과 정리</h3>
        <button onClick={() => setShowTimer(!showTimer)}>타이머 {showTimer ? '없애기' : '만들기'}</button>
        {/* false가 되면 자식 컴포넌트가 사라진다 (unmount) */}
        {showTimer && <FunctionTimer />}
      </section>

      <section>
        <h3>updated</h3>
        <button onClick={() => setCount(count + 1)}>count: {count}</button>
      </section>

      <h2>useRef - 태그 직접 다루기</h2>

      <section>
        <h3>focus</h3>
        <input ref={nameInput} placeholder="자동 포커스" />
        <button onClick={focusInput}>다시 포커스</button>
      </section>

      <section>
        <h3>scroll ($nextTick 대신 useEffect)</h3>
        <div ref={messageBox} className={styles.messageBox}>
          {messages.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>
        <button onClick={addMessage}>메시지 추가</button>
      </section>

      <section>
        <h3>크기 재기</h3>
        <button onClick={measureWidth}>위 메시지 박스 너비 재기</button>
        <p>너비: {boxWidth}px</p>
      </section>
    </>
  )
}

export default FunctionDefault
