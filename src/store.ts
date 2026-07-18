export type CartItem = {
  id: string;
  name: string;
  beads: string[];
  beadCount: number;
  price: number;
  addedAt: number;
};

export type SavedDesign = {
  id: string;
  name: string;
  beads: string[];
  beadCount: number;
  wristSize: number;
  beadSize: number;
  createdAt: number;
};

const CART_KEY = "astris_cart";
const DESIGNS_KEY = "astris_saved_designs";

export function getCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addToCart(item: Omit<CartItem, "id" | "addedAt">) {
  const cart = getCart();
  const newItem: CartItem = {
    ...item,
    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
    addedAt: Date.now(),
  };
  cart.push(newItem);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return newItem;
}

export function removeFromCart(id: string) {
  const cart = getCart().filter((item) => item.id !== id);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

export function clearCart() {
  localStorage.setItem(CART_KEY, JSON.stringify([]));
}

export function getCartCount(): number {
  return getCart().length;
}

export function getSavedDesigns(): SavedDesign[] {
  try {
    const raw = localStorage.getItem(DESIGNS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveDesign(design: Omit<SavedDesign, "id" | "createdAt">) {
  const designs = getSavedDesigns();
  const newDesign: SavedDesign = {
    ...design,
    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
    createdAt: Date.now(),
  };
  designs.unshift(newDesign);
  localStorage.setItem(DESIGNS_KEY, JSON.stringify(designs));
  return newDesign;
}

export function deleteDesign(id: string) {
  const designs = getSavedDesigns().filter((d) => d.id !== id);
  localStorage.setItem(DESIGNS_KEY, JSON.stringify(designs));
  return designs;
}