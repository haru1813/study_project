import { Link, Outlet, useLocation, useNavigate } from 'react-router'

function FunctionDefault() {
  const location = useLocation() // 현재 주소 정보 ($route)
  const navigate = useNavigate() // 이동 도구 ($router)

  function goUser(id: number) {
    navigate(`/study10/function/user/${id}`)
  }

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <section>
        <h3>현재 주소 (useLocation)</h3>
        <p>{location.pathname}</p>
      </section>

      <section>
        <h3>Link로 이동 (RouterLink)</h3>
        {/* / 로 시작하면 절대 경로, / 없이 쓰면 지금 라우트 기준 상대 경로 */}
        <Link to="/study10/function/user/1">하루 (절대 경로)</Link> | <Link to="user/2">루비 (상대 경로)</Link> |{' '}
        <Link to="user/99">없는 회원</Link>
      </section>

      <section>
        <h3>코드로 이동 (useNavigate)</h3>
        <button onClick={() => goUser(1)}>하루</button>
        <button onClick={() => goUser(2)}>루비</button>
        {/* -1 = 뒤로가기 */}
        <button onClick={() => navigate(-1)}>뒤로</button>
      </section>

      <section>
        <h3>중첩 라우트 자리</h3>
        {/* user/:id 자식이 여기에 그려진다 */}
        <Outlet />
      </section>
    </>
  )
}

export default FunctionDefault
