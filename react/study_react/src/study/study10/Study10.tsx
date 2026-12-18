import { Link, Outlet } from 'react-router'

function Study10() {
  return (
    <>
      {/* 이 단원은 화면 이동이 주제라서 두 판을 주소로 나눴다 */}
      <Link to="/study10/class">클래스형</Link> | <Link to="/study10/function">함수형</Link>
      <hr />
      {/* 자식 라우트(class, function)가 여기에 그려진다 (RouterView) */}
      <Outlet />
    </>
  )
}

export default Study10
