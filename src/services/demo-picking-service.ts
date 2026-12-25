import { initialHistory, initialProducts, locations as initialLocations } from '../data/mockData';
import type { MovementLog, MovementType, Product, User, UserRole } from '../types';
import type { MovementPayload, ProductPayload } from './picking-system-service';

const demoRoleKey = 'smart-picking-demo-role';

export const demoUsers: readonly User[] = [
  { id: 1, username: 'demo-admin', role: 'admin', name: 'แอดมิน' },
  { id: 2, username: 'demo-employee', role: 'employee', name: 'พนักงาน' },
];

export function getStoredDemoUser() {
  const role = sessionStorage.getItem(demoRoleKey);
  return demoUsers.find(user => user.role === role) ?? null;
}

export function selectDemoUser(role: UserRole) {
  sessionStorage.setItem(demoRoleKey, role);
}

let products = [...initialProducts];
let history = [...initialHistory];
let locations = [...initialLocations];
let nextProductId = Math.max(0, ...products.map(product => product.id)) + 1;
let nextMovementId = Math.max(0, ...history.map(movement => movement.id)) + 1;

function addLocation(location: string) {
  if (!locations.some(current => current.toLowerCase() === location.toLowerCase())) {
    locations = [...locations, location];
  }
}

function getProduct(id: number) {
  const product = products.find(item => item.id === id);
  if (!product) throw new Error('ไม่พบรายการสินค้า');
  return product;
}

function replaceProduct(product: Product) {
  products = products.map(item => item.id === product.id ? product : item);
}

function createMovement(payload: MovementPayload, type: MovementType) {
  const { productId, quantity, location, person } = payload;
  if (!Number.isSafeInteger(quantity) || quantity <= 0 || !location || !person) {
    throw new Error('กรุณากรอกข้อมูลรายการให้ถูกต้อง');
  }

  const current = getProduct(productId);
  const stock = current.stock + (type === 'IN' ? quantity : -quantity);
  if (stock < 0) throw new Error(`สต๊อกไม่เพียงพอ คงเหลือ ${current.stock} ชิ้น`);
  if (!Number.isSafeInteger(stock)) throw new Error('จำนวนสินค้าเกินขีดจำกัด');

  const product = { ...current, stock };
  const movement: MovementLog = {
    id: nextMovementId++,
    productId,
    type,
    quantity,
    location,
    person,
    timestamp: new Date().toISOString(),
  };
  replaceProduct(product);
  history = [movement, ...history];
  addLocation(location);

  return { product, movement, locations };
}

export const demoPickingService = {
  async logout() {
    sessionStorage.removeItem(demoRoleKey);
  },

  async getInitialData() {
    return { products, history, locations };
  },

  async createProduct(payload: ProductPayload) {
    const product = { ...payload, id: nextProductId++ };
    products = [...products, product];
    addLocation(product.binLocation);
    return product;
  },

  async updateProduct(productId: number, payload: ProductPayload) {
    getProduct(productId);
    const product = { ...payload, id: productId };
    replaceProduct(product);
    addLocation(product.binLocation);
    return product;
  },

  async deleteProduct(productId: number) {
    const deletedProduct = getProduct(productId);
    products = products.filter(product => product.id !== productId);
    return { productId, deletedProduct };
  },

  async createInboundMovement(payload: MovementPayload) {
    return createMovement(payload, 'IN');
  },

  async createOutboundMovement(payload: MovementPayload) {
    return createMovement(payload, 'OUT');
  },
};
