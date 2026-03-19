import { APIRequestContext } from '@playwright/test';

export interface User {
  firstName: string;
  lastName: string;
  age: number;
  email?: string;
}

export interface Product {
  title: string;
  price: number;
  stock?: number;
  category?: string;
}

export class ApiClient {
  constructor(protected request: APIRequestContext, protected base = '') {}

  get(path: string, opts?: any) { return this.request.get(this.base + path, opts); }
  post(path: string, data?: any) { return this.request.post(this.base + path, { data }); }
  put(path: string, data?: any) { return this.request.put(this.base + path, { data }); }
  patch(path: string, data?: any) { return this.request.patch(this.base + path, { data }); }
  delete(path: string) { return this.request.delete(this.base + path); }
}

export class UsersApi extends ApiClient {
  createUser(user: User) { return this.post('/users/add', user); }
  getUser(id: number) { return this.get(`/users/${id}`); }
  updateUser(id: number, user: Partial<User>) { return this.put(`/users/${id}`, user); }
  patchUser(id: number, user: Partial<User>) { return this.patch(`/users/${id}`, user); }
  deleteUser(id: number) { return this.delete(`/users/${id}`); }
  listUsers(limit = 10, skip = 0) { return this.get(`/users?limit=${limit}&skip=${skip}`); }
  searchUsers(query: string) { return this.get(`/users/search?q=${query}`); }
}

export class ProductsApi extends ApiClient {
  createProduct(product: Product) { return this.post('/products/add', product); }
  getProduct(id: number) { return this.get(`/products/${id}`); }
  updateProduct(id: number, product: Partial<Product>) { return this.put(`/products/${id}`, product); }
  deleteProduct(id: number) { return this.delete(`/products/${id}`); }
  listProducts(limit = 10, skip = 0) { return this.get(`/products?limit=${limit}&skip=${skip}`); }
  searchProducts(query: string) { return this.get(`/products/search?q=${query}`); }
  getByCategory(category: string) { return this.get(`/products/category/${category}`); }
  listCategories() { return this.get('/products/categories'); }
}

export class AuthApi extends ApiClient {
  login(username: string, password: string) {
    return this.post('/auth/login', { username, password });
  }
  getMe(token: string) {
    return this.get('/auth/me', { headers: { 'Authorization': `Bearer ${token}` } });
  }
  refresh(refreshToken: string) {
    return this.post('/auth/refresh', { refreshToken });
  }
}
