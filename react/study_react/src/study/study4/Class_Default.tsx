import { Component } from 'react'

const fruits = ['사과', '바나나', '딸기', '블루베리']

interface State {
  price: number
  quantity: number
  firstName: string
  lastName: string
  keyword: string
  other: number
  search: string
  searchLog: string[]
  user: { name: string; age: number }
}

class ClassDefault extends Component<object, State> {
  state: State = {
    price: 10000,
    quantity: 3,
    firstName: '박',
    lastName: '하루',
    keyword: '',
    other: 0,
    search: '',
    searchLog: [],
    user: { name: '루비', age: 3 },
  }

  // computed → getter (render 때마다 다시 계산, 캐싱 없음)
  get total() {
    console.log('[클래스형] getter total 계산')
    return this.state.price * this.state.quantity
  }

  getTotal() {
    console.log('[클래스형] 메서드 getTotal 실행')
    return this.state.price * this.state.quantity
  }

  // 값이 바뀔 때 할 일은 이벤트에서 바로 하는 게 우선
  changeSearch = (value: string) => {
    this.setState({
      searchLog: [...this.state.searchLog, `'${this.state.search}' → '${value}'`],
      search: value,
    })
  }

  // 처음 화면에 붙은 직후 한 번 (= immediate)
  componentDidMount() {
    console.log(`[클래스형] componentDidMount quantity = ${this.state.quantity}`)
  }

  // state가 바뀐 직후마다 실행 → 이전 값과 비교해서 바뀐 것만 처리 (= watch)
  componentDidUpdate(_prevProps: object, prevState: State) {
    if (prevState.search !== this.state.search) {
      console.log(`[클래스형] search '${prevState.search}' → '${this.state.search}'`)
    }
    // 객체는 새 객체로 바꿨을 때만 !== 가 된다 (deep 옵션 없음)
    if (prevState.user !== this.state.user) {
      console.log(`[클래스형] user = ${this.state.user.name}, ${this.state.user.age}살`)
    }
    if (prevState.quantity !== this.state.quantity) {
      console.log(`[클래스형] quantity = ${this.state.quantity}`)
    }
  }

  render() {
    const { price, quantity, firstName, lastName, keyword, other, search, searchLog, user } = this.state
    const fullName = firstName + lastName
    const filteredFruits = fruits.filter((fruit) => fruit.includes(keyword))

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <h2>계산된 값 (computed)</h2>

        <section>
          <h3>합계 계산</h3>
          <p>
            가격 <input value={price} onChange={(e) => this.setState({ price: Number(e.target.value) })} />
          </p>
          <p>
            수량 <input value={quantity} onChange={(e) => this.setState({ quantity: Number(e.target.value) })} />
          </p>
          <p>합계: {this.total}</p>
        </section>

        <section>
          <h3>문자열 합치기</h3>
          <input value={firstName} onChange={(e) => this.setState({ firstName: e.target.value })} />{' '}
          <input value={lastName} onChange={(e) => this.setState({ lastName: e.target.value })} />
          <p>fullName: {fullName}</p>
        </section>

        <section>
          <h3>목록 필터링</h3>
          <input value={keyword} onChange={(e) => this.setState({ keyword: e.target.value })} placeholder="과일 검색" />
          <ul>
            {filteredFruits.map((fruit) => (
              <li key={fruit}>{fruit}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>getter vs 메서드 (캐싱 없음)</h3>
          {/* 클래스형엔 useMemo가 없다 → 버튼을 누르면 둘 다 다시 실행된다 */}
          <p>getter: {this.total}</p>
          <p>메서드: {this.getTotal()}</p>
          <button onClick={() => this.setState({ other: other + 1 })}>상관없는 값 바꾸기 ({other})</button>
        </section>

        <h2>감시 (watch)</h2>

        <section>
          <h3>이벤트에서 바로 처리</h3>
          <input value={search} onChange={(e) => this.changeSearch(e.target.value)} placeholder="입력해 보기" />
          <ul>
            {searchLog.map((log, index) => (
              <li key={index}>{log}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3>객체 감시 (deep)</h3>
          {/* 새 객체로 바꿔야 componentDidUpdate에서 바뀐 걸 안다 */}
          <button onClick={() => this.setState({ user: { ...user, age: user.age + 1 } })}>루비 나이 +1</button>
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
}

export default ClassDefault
