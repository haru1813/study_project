import { useEffect, useMemo, useState } from 'react'

const fruits = ['사과', '바나나', '딸기', '블루베리']

function FunctionDefault() {
  const [price, setPrice] = useState(10000)
  const [quantity, setQuantity] = useState(3)
  const [firstName, setFirstName] = useState('박')
  const [lastName, setLastName] = useState('하루')
  const [keyword, setKeyword] = useState('')
  const [other, setOther] = useState(0)
  const [search, setSearch] = useState('')
  const [searchLog, setSearchLog] = useState<string[]>([])
  const [user, setUser] = useState({ name: '루비', age: 3 })

  // computed → 그냥 변수 (state가 바뀌면 함수 전체가 다시 실행되니 자동으로 다시 계산된다)
  const total = price * quantity
  const fullName = firstName + lastName
  const filteredFruits = fruits.filter((fruit) => fruit.includes(keyword))

  // 캐싱이 필요할 때만 useMemo: [price, quantity]가 바뀔 때만 다시 계산
  const memoTotal = useMemo(() => {
    console.log('[함수형] useMemo total 계산')
    return price * quantity
  }, [price, quantity])

  function getTotal() {
    console.log('[함수형] 함수 getTotal 실행')
    return price * quantity
  }

  // 값이 바뀔 때 할 일은 이벤트에서 바로 하는 게 우선 (watch를 흉내 내려고 useEffect를 쓰지 않는다)
  function changeSearch(value: string) {
    setSearchLog([...searchLog, `'${search}' → '${value}'`])
    setSearch(value)
  }

  // useEffect: 화면 밖(콘솔, 서버, document.title 등)과 맞출 때
  // [search]가 바뀔 때마다 실행 (= watch)
  useEffect(() => {
    console.log(`[함수형] useEffect search = '${search}'`)
  }, [search])

  // 객체는 통째로 새 객체로 바꿔야 바뀐 걸 안다 (deep 옵션 없음)
  useEffect(() => {
    console.log(`[함수형] useEffect user = ${user.name}, ${user.age}살`)
  }, [user])

  // useEffect는 처음 화면이 뜰 때도 무조건 한 번 실행된다 (= immediate)
  useEffect(() => {
    console.log(`[함수형] useEffect quantity = ${quantity}`)
  }, [quantity])

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>계산된 값 (computed)</h2>

      <section>
        <h3>합계 계산</h3>
        <p>
          가격 <input value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        </p>
        <p>
          수량 <input value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} />
        </p>
        <p>합계: {total}</p>
      </section>

      <section>
        <h3>문자열 합치기</h3>
        <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />{' '}
        <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
        <p>fullName: {fullName}</p>
      </section>

      <section>
        <h3>목록 필터링</h3>
        <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="과일 검색" />
        <ul>
          {filteredFruits.map((fruit) => (
            <li key={fruit}>{fruit}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>useMemo vs 함수 (캐싱)</h3>
        {/* F12 콘솔을 열고 버튼을 눌러 보면 함수만 다시 실행된다 */}
        <p>useMemo: {memoTotal}</p>
        <p>함수: {getTotal()}</p>
        <button onClick={() => setOther(other + 1)}>상관없는 값 바꾸기 ({other})</button>
      </section>

      <h2>감시 (watch)</h2>

      <section>
        <h3>이벤트에서 바로 처리</h3>
        <input value={search} onChange={(e) => changeSearch(e.target.value)} placeholder="입력해 보기" />
        <ul>
          {searchLog.map((log, index) => (
            <li key={index}>{log}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>객체 감시 (deep)</h3>
        {/* user.age++ 처럼 직접 바꾸면 React가 모른다 → 새 객체로 */}
        <button onClick={() => setUser({ ...user, age: user.age + 1 })}>루비 나이 +1</button>
        <p>
          {user.name}, {user.age}살
        </p>
      </section>

      <section>
        <h3>처음에도 실행 (immediate)</h3>
        {/* 콘솔에 처음 뜰 때 quantity = 3 이 찍혀 있다. 위 수량을 바꾸면 또 찍힌다 */}
        <p>quantity: {quantity}</p>
      </section>
    </>
  )
}

export default FunctionDefault
