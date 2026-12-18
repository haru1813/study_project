import { Component } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router'
import type { NavigateFunction } from 'react-router'

interface Props {
  pathname: string
  navigate: NavigateFunction
}

class ClassDefault extends Component<Props> {
  goUser = (id: number) => {
    this.props.navigate(`/study10/class/user/${id}`)
  }

  render() {
    const { pathname, navigate } = this.props

    return (
      <>
        <h1>클래스형 컴포넌트</h1>

        <section>
          <h3>현재 주소 (props로 받은 location)</h3>
          <p>{pathname}</p>
        </section>

        <section>
          <h3>Link로 이동 (RouterLink)</h3>
          {/* / 로 시작하면 절대 경로, / 없이 쓰면 지금 라우트 기준 상대 경로 */}
          <Link to="/study10/class/user/1">하루 (절대 경로)</Link> | <Link to="user/2">루비 (상대 경로)</Link> |{' '}
          <Link to="user/99">없는 회원</Link>
        </section>

        <section>
          <h3>코드로 이동 (props로 받은 navigate)</h3>
          <button onClick={() => this.goUser(1)}>하루</button>
          <button onClick={() => this.goUser(2)}>루비</button>
          <button onClick={() => navigate(-1)}>뒤로</button>
        </section>

        <section>
          <h3>중첩 라우트 자리</h3>
          <Outlet />
        </section>
      </>
    )
  }
}

// 클래스형은 Hook을 못 쓴다 → 함수형으로 감싸서 props로 넘겨준다 (옛날엔 withRouter가 해 주던 일)
function ClassDefaultWithRouter() {
  const location = useLocation()
  const navigate = useNavigate()
  return <ClassDefault pathname={location.pathname} navigate={navigate} />
}

export default ClassDefaultWithRouter
