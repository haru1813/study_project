import { Link, useLocation } from 'react-router'

function NotFound() {
  const location = useLocation()

  return (
    <>
      <h1>404</h1>
      <p>{location.pathname} 는 없는 페이지입니다.</p>
      <Link to="/">처음으로</Link>
    </>
  )
}

export default NotFound
