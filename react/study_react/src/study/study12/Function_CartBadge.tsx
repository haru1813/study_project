import { useCartStore } from './stores/cart'

// 상품 목록, 장바구니와 멀리 떨어진 곳에서도 같은 값을 쓴다
function FunctionCartBadge() {
  // selector 안에서 계산해서 숫자만 꺼낼 수도 있다
  const totalCount = useCartStore((state) => state.items.reduce((sum, i) => sum + i.quantity, 0))

  return <p>🛒 {totalCount}</p>
}

export default FunctionCartBadge
