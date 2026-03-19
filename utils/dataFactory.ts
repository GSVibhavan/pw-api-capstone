import type { User, Product } from './apiClient.js';

export const UserFactory = {
  build: (overrides: Partial<User> = {}): User => ({
    firstName: 'Test',
    lastName: 'User',
    age: 25,
    email: 'test.user@example.com',
    ...overrides
  }),

  buildList: (count: number, overrides: Partial<User> = {}): User[] =>
    Array.from({ length: count }, (_, i) =>
      UserFactory.build({ firstName: `User${i + 1}`, ...overrides })
    )
};

export const ProductFactory = {
  build: (overrides: Partial<Product> = {}): Product => ({
    title: 'Test Product',
    price: 99.99,
    stock: 100,
    category: 'test',
    ...overrides
  }),

  buildList: (count: number, overrides: Partial<Product> = {}): Product[] =>
    Array.from({ length: count }, (_, i) =>
      ProductFactory.build({ title: `Product ${i + 1}`, ...overrides })
    )
};
