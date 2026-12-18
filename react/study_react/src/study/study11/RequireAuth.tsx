import type { ReactNode } from 'react'
import { Navigate, useOutletContext } from 'react-router'
import type { AuthContext } from './auth'

// beforeEach 같은 전역 가드가 없다 → 막고 싶은 화면을 이 컴포넌트로 감싼다
function RequireAuth({ children }: { children: ReactNode }) {
  const { loggedIn } = useOutletContext<AuthContext>()

  if (!loggedIn) {
    // <Navigate>: 그려지는 순간 다른 주소로 보낸다 / replace: 뒤로가기 기록에 안 남긴다
    return <Navigate to="/study11" replace state={{ message: '로그인이 필요합니다.' }} />
  }

  return children
}

export default RequireAuth
