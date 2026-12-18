import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import type { AuthContext } from './auth'

function FunctionDefault() {
  // 로그인 상태 (전역 상태는 study12에서, 지금은 부모 라우트가 들고 있는다)
  const [loggedIn, setLoggedIn] = useState(false)
  // state: 주소창에 안 보이게 이동하면서 같이 넘긴 값 (RequireAuth가 보낸 메시지)
  const message = (useLocation().state as { message?: string } | null)?.message

  const auth: AuthContext = { loggedIn }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <section>
        <h3>로그인 상태</h3>
        <p>{loggedIn ? '로그인됨' : '로그아웃'}</p>
        <button onClick={() => setLoggedIn(!loggedIn)}>로그인 / 로그아웃</button>
        {message && <p>{message}</p>}
      </section>

      <section>
        <h3>메뉴</h3>
        <Link to="list">목록</Link> | <Link to="list?page=3">목록 3페이지</Link> |{' '}
        {/* 로그인 안 하면 RequireAuth가 돌려보낸다 */}
        <Link to="mypage">마이페이지</Link> | <Link to="item/7">7번 글</Link> |{' '}
        {/* 숫자가 아니라서 404 */}
        <Link to="item/abc">abc번 글</Link> | <Link to="nothing">없는 주소</Link>
      </section>

      <section>
        {/* context: 자식 라우트에게 값 넘기기 (자식은 useOutletContext로 꺼낸다) */}
        <Outlet context={auth} />
      </section>
    </>
  )
}

export default FunctionDefault
