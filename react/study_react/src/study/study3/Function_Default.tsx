import { useState } from 'react'

const hobbyList = ['게임', '산책', '팔씨름']

function FunctionDefault() {
  // 빈 배열은 무엇이 들어갈지 몰라서 useState<string[]> 로 타입을 알려 준다
  const [name, setName] = useState('')
  const [memo, setMemo] = useState('')
  const [agree, setAgree] = useState(false)
  const [hobbies, setHobbies] = useState<string[]>([])
  const [gender, setGender] = useState('')
  const [city, setCity] = useState('')
  const [trimText, setTrimText] = useState('')
  const [age, setAge] = useState(0)
  const [lazyText, setLazyText] = useState('')

  // 체크하면 배열에 넣고, 해제하면 뺀다 (v-model이 해 주던 일)
  function toggleHobby(hobby: string, checked: boolean) {
    if (checked) setHobbies([...hobbies, hobby])
    else setHobbies(hobbies.filter((h) => h !== hobby))
  }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <h2>제어 컴포넌트 - value + onChange (v-model)</h2>

      <section>
        <h3>input (text)</h3>
        {/* value로 state를 보여 주고, onChange로 state를 바꾼다 */}
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="이름 입력" />
        <p>name: {name}</p>
        <button onClick={() => setName('루비')}>코드에서 '루비'로 바꾸기</button>
      </section>

      <section>
        <h3>textarea</h3>
        {/* HTML과 달리 내용도 value로 준다 */}
        <textarea value={memo} onChange={(e) => setMemo(e.target.value)} />
        <p>memo: {memo}</p>
      </section>

      <section>
        <h3>checkbox (하나)</h3>
        {/* value가 아니라 checked */}
        <label>
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} /> 약관 동의
        </label>
        <p>agree: {String(agree)}</p>
      </section>

      <section>
        <h3>checkbox (여러 개)</h3>
        {hobbyList.map((hobby) => (
          <label key={hobby}>
            <input
              type="checkbox"
              checked={hobbies.includes(hobby)}
              onChange={(e) => toggleHobby(hobby, e.target.checked)}
            />{' '}
            {hobby}
          </label>
        ))}
        <p>hobbies: {JSON.stringify(hobbies)}</p>
      </section>

      <section>
        <h3>radio</h3>
        <label>
          <input type="radio" value="남" checked={gender === '남'} onChange={(e) => setGender(e.target.value)} /> 남
        </label>
        <label>
          <input type="radio" value="여" checked={gender === '여'} onChange={(e) => setGender(e.target.value)} /> 여
        </label>
        <p>gender: {gender}</p>
      </section>

      <section>
        <h3>select</h3>
        {/* option에 selected 대신 select에 value */}
        <select value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="">선택하세요</option>
          <option value="서울">서울</option>
          <option value="인천">인천</option>
          <option value="경기">경기</option>
        </select>
        <p>city: {city}</p>
      </section>

      <h2>수식어 대신 직접 처리</h2>

      <section>
        <h3>trim (.trim)</h3>
        {/* 저장은 그대로, 쓸 때 trim (입력할 때 지우면 단어 사이 공백도 못 친다) */}
        <input value={trimText} onChange={(e) => setTrimText(e.target.value)} placeholder="  앞뒤에 공백 넣어 보기  " />
        <p>trimText: [{trimText.trim()}]</p>
      </section>

      <section>
        <h3>Number (.number)</h3>
        {/* e.target.value 는 항상 문자열 → 직접 숫자로 */}
        <input value={age} onChange={(e) => setAge(Number(e.target.value))} />
        <p>
          age: {age} / typeof: {typeof age}
        </p>
      </section>

      <section>
        <h3>onBlur (.lazy)</h3>
        {/* React의 onChange는 칠 때마다 발생한다 → 벗어날 때 반영하려면 onBlur */}
        {/* defaultValue: 처음 값만 주고 입력칸은 브라우저가 관리 (비제어 컴포넌트) */}
        <input defaultValue="" onBlur={(e) => setLazyText(e.target.value)} />
        <p>lazyText: {lazyText}</p>
      </section>
    </>
  )
}

export default FunctionDefault
