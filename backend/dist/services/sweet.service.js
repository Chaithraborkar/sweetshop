"use strict";
// backend/src/services/sweet.service.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSweet = createSweet;
exports.getAllSweets = getAllSweets;
exports.searchSweets = searchSweets;
exports.updateSweet = updateSweet;
exports.deleteSweet = deleteSweet;
exports.purchaseSweet = purchaseSweet;
exports.restockSweet = restockSweet;
const store = [];
let idCounter = 1;
async function createSweet(body) {
    const sweet = { id: String(idCounter++), name: body.name || 'unnamed', price: body.price, category: body.category, stock: body.stock || 0 };
    store.push(sweet);
    return sweet;
}
async function getAllSweets() {
    return store;
}
async function searchSweets(query) {
    return store.filter(s => {
        var _a, _b;
        if (query.name && !s.name.includes(query.name))
            return false;
        if (query.category && s.category !== query.category)
            return false;
        if (query.minPrice !== undefined && ((_a = s.price) !== null && _a !== void 0 ? _a : 0) < query.minPrice)
            return false;
        if (query.maxPrice !== undefined && ((_b = s.price) !== null && _b !== void 0 ? _b : 0) > query.maxPrice)
            return false;
        return true;
    });
}
async function updateSweet(id, body) {
    const idx = store.findIndex(s => s.id === id);
    if (idx === -1)
        return null;
    store[idx] = { ...store[idx], ...body };
    return store[idx];
}
async function deleteSweet(id) {
    const idx = store.findIndex(s => s.id === id);
    if (idx === -1)
        return false;
    store.splice(idx, 1);
    return true;
}
async function purchaseSweet(id, qty) {
    var _a, _b;
    const sweet = store.find(s => s.id === id);
    if (!sweet)
        throw new Error('not found');
    if (((_a = sweet.stock) !== null && _a !== void 0 ? _a : 0) < qty)
        throw new Error('insufficient stock');
    sweet.stock = ((_b = sweet.stock) !== null && _b !== void 0 ? _b : 0) - qty;
    return sweet;
}
async function restockSweet(id, qty) {
    var _a;
    const sweet = store.find(s => s.id === id);
    if (!sweet)
        throw new Error('not found');
    sweet.stock = ((_a = sweet.stock) !== null && _a !== void 0 ? _a : 0) + qty;
    return sweet;
}
