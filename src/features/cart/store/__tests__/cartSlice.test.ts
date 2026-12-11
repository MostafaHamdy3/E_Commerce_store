import { makeProduct } from "@/shared/test-utils/fixtures";

// Imported after jest.mock so the slice's initial state uses the mocked loadCart.
import { saveCart } from "@/features/cart/services/Cart";
import {
  addToCart,
  cartReducer,
  clearCart,
  removeFromCart,
  toggleCart,
  updateQuantity,
} from "@/features/cart/store/cartSlice";

// The reducer passes an Immer draft to saveCart, which is revoked once the reducer returns,
// so the mock snapshots what was persisted at call time.
const mockPersisted: unknown[] = [];
jest.mock("@/features/cart/services/Cart", () => ({
  loadCart: jest.fn(() => []),
  saveCart: jest.fn((items: unknown) => mockPersisted.push(JSON.parse(JSON.stringify(items)))),
}));

const empty = { items: [] };
const withItem = (quantity = 1) => ({ items: [{ ...makeProduct({ id: 1 }), quantity }] });

describe("cartSlice", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockPersisted.length = 0;
  });

  it("starts from the persisted cart", () => {
    expect(cartReducer(undefined, { type: "@@INIT" })).toEqual(empty);
  });

  it("adds a new product with quantity 1 and persists the cart", () => {
    const state = cartReducer(empty, addToCart(makeProduct({ id: 1 })));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
    expect(mockPersisted).toEqual([state.items]);
  });

  it("increments the quantity when the product is already in the cart", () => {
    const state = cartReducer(withItem(2), addToCart(makeProduct({ id: 1 })));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(3);
  });

  it("removes a product by id", () => {
    expect(cartReducer(withItem(), removeFromCart(1)).items).toEqual([]);
  });

  it("updates the quantity of an existing item", () => {
    expect(cartReducer(withItem(), updateQuantity({ id: 1, quantity: 5 })).items[0].quantity).toBe(
      5,
    );
  });

  it("removes the item when the quantity drops to zero or below", () => {
    expect(cartReducer(withItem(), updateQuantity({ id: 1, quantity: 0 })).items).toEqual([]);
  });

  it("ignores quantity updates for products not in the cart", () => {
    const state = cartReducer(withItem(), updateQuantity({ id: 99, quantity: 4 }));

    expect(state).toEqual(withItem());
    expect(saveCart).not.toHaveBeenCalled();
  });

  it("toggles a product in and out of the cart", () => {
    const added = cartReducer(empty, toggleCart(makeProduct({ id: 1 })));
    expect(added.items).toHaveLength(1);

    const removed = cartReducer(added, toggleCart(makeProduct({ id: 1 })));
    expect(removed.items).toEqual([]);
  });

  it("clears the cart", () => {
    expect(cartReducer(withItem(3), clearCart())).toEqual(empty);
    expect(saveCart).toHaveBeenCalledWith([]);
  });
});
