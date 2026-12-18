import { create } from 'zustand'

export interface Product {
  id: number
  name: string
  price: number
}

interface CartItem extends Product {
  quantity: number
}

interface CartState {
  items: CartItem[]
  add: (product: Product) => void
  remove: (id: number) => void
  clear: () => void
}

// create: 값과 그 값을 바꾸는 함수를 한 객체에 담는다 (Pinia의 state + actions)
// set: 바꿀 값만 넘기면 나머지는 그대로 합쳐진다 / 객체·배열은 새로 만들어서 넘긴다 (불변성)
export const useCartStore = create<CartState>((set) => ({
  items: [],
  add: (product) =>
    set((state) => {
      const item = state.items.find((i) => i.id === product.id)
      if (item) {
        return { items: state.items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)) }
      }
      return { items: [...state.items, { ...product, quantity: 1 }] }
    }),
  remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
}))
