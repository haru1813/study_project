import { useCartStore } from './stores/cart'

const products = [
  { id: 1, name: '사료', price: 20000 },
  { id: 2, name: '간식', price: 5000 },
  { id: 3, name: '장난감', price: 8000 },
]

function FunctionProductList() {
  // 필요한 것만 골라 꺼낸다 (selector) → add만 쓰니까 items가 바뀌어도 다시 안 그려진다
  const add = useCartStore((state) => state.add)

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          {product.name} {product.price}원 <button onClick={() => add(product)}>담기</button>
        </li>
      ))}
    </ul>
  )
}

export default FunctionProductList
