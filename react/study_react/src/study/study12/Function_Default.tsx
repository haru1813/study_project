import { useAuthStore } from './stores/auth'
import FunctionProductList from './Function_ProductList'
import FunctionCart from './Function_Cart'
import FunctionCartBadge from './Function_CartBadge'

function FunctionDefault() {
  const user = useAuthStore((state) => state.user)
  const login = useAuthStore((state) => state.login)
  const logout = useAuthStore((state) => state.logout)

  return (
    <>
      <h1>함수형 컴포넌트</h1>

      <section>
        <h3>헤더 (다른 컴포넌트)</h3>
        <FunctionCartBadge />
      </section>

      <section>
        <h3>로그인</h3>
        <p>{user ? `${user}님 로그인` : '로그아웃'}</p>
        <button onClick={() => login('하루')}>하루로 로그인</button>
        <button onClick={logout}>로그아웃</button>
      </section>

      <section>
        <h3>장바구니</h3>
        {/* 형제 컴포넌트끼리 props / 콜백 없이 같은 데이터를 쓴다 */}
        <FunctionProductList />
        <FunctionCart />
      </section>
    </>
  )
}

export default FunctionDefault
