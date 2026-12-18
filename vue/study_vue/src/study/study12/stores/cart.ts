import { defineStore } from "pinia";

export interface Product {
  id: number;
  name: string;
  price: number;
}

interface CartItem extends Product {
  quantity: number;
}

// 옵션 스토어: state / getters / actions (옵션 API와 닮은 모양)
export const useCartStore = defineStore("cart", {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    totalCount: (state) => state.items.reduce((sum, i) => sum + i.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  },
  actions: {
    add(product: Product) {
      const item = this.items.find((i) => i.id === product.id);
      if (item) item.quantity++;
      else this.items.push({ ...product, quantity: 1 });
    },
    remove(id: number) {
      this.items = this.items.filter((i) => i.id !== id);
    },
    clear() {
      this.items = [];
    },
  },
});
