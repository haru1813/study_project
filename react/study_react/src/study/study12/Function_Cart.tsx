import { useCartStore } from './stores/cart'

function FunctionCart() {
  const items = useCartStore((state) => state.items)
  const remove = useCartStore((state) => state.remove)
  const clear = useCartStore((state) => state.clear)

  // getters가 따로 없다 → 꺼낸 값으로 그냥 계산 (study4의 "computed = 변수")
  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} x {item.quantity}
            <button onClick={() => remove(item.id)}>삭제</button>
          </li>
        ))}
      </ul>
      <p>
        총 {totalCount}개 / {totalPrice}원
      </p>
      <button onClick={clear}>비우기</button>
    </>
  )
}

export default FunctionCart
