// backend/src/services/sweet.service.ts

// Minimal in-memory store for sweets — replace with DB-backed logic later
type Sweet = {
  id: string;
  name: string;
  price?: number;
  category?: string;
  stock?: number;
};

const store: Sweet[] = [];
let idCounter = 1;

export async function createSweet(body: any) {
  const sweet: Sweet = { id: String(idCounter++), name: body.name || 'unnamed', price: body.price, category: body.category, stock: body.stock || 0 };
  store.push(sweet);
  return sweet;
}

export async function getAllSweets() {
  return store;
}

export async function searchSweets(query: any) {
  return store.filter(s => {
    if (query.name && !s.name.includes(query.name)) return false;
    if (query.category && s.category !== query.category) return false;
    if (query.minPrice !== undefined && (s.price ?? 0) < query.minPrice) return false;
    if (query.maxPrice !== undefined && (s.price ?? 0) > query.maxPrice) return false;
    return true;
  });
}

export async function updateSweet(id: string, body: any) {
  const idx = store.findIndex(s => s.id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...body };
  return store[idx];
}

export async function deleteSweet(id: string) {
  const idx = store.findIndex(s => s.id === id);
  if (idx === -1) return false;
  store.splice(idx, 1);
  return true;
}

export async function purchaseSweet(id: string, qty: number) {
  const sweet = store.find(s => s.id === id);
  if (!sweet) throw new Error('not found');
  if ((sweet.stock ?? 0) < qty) throw new Error('insufficient stock');
  sweet.stock = (sweet.stock ?? 0) - qty;
  return sweet;
}

export async function restockSweet(id: string, qty: number) {
  const sweet = store.find(s => s.id === id);
  if (!sweet) throw new Error('not found');
  sweet.stock = (sweet.stock ?? 0) + qty;
  return sweet;
}
