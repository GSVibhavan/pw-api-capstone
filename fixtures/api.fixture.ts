import { test as base } from '@playwright/test';
import { UsersApi, ProductsApi, AuthApi } from '../utils/apiClient.js';

const BASE = process.env.BASE_URL || 'https://dummyjson.com';

type ApiFixtures = {
  usersApi: UsersApi;
  productsApi: ProductsApi;
  authApi: AuthApi;
};

export const test = base.extend<ApiFixtures>({
  usersApi: async ({ request }, use) => {
    await use(new UsersApi(request, BASE));
  },
  productsApi: async ({ request }, use) => {
    await use(new ProductsApi(request, BASE));
  },
  authApi: async ({ request }, use) => {
    await use(new AuthApi(request, BASE));
  }
});

export const expect = test.expect;
