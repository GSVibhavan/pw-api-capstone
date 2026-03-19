import { test, expect } from '../../fixtures/api.fixture.js';
import { ProductFactory } from '../../utils/dataFactory.js';
import { productSchema, paginatedProductsSchema } from '../../utils/schemas.js';
import Ajv from 'ajv';

const ajv = new Ajv();
const PERF_BUDGET_MS = 800;

test.describe('@smoke @api Products - Get & Schema', () => {
  test('@smoke get product by ID returns valid schema', async ({ productsApi }) => {
    const start = Date.now();
    const res = await productsApi.getProduct(1);
    const duration = Date.now() - start;

    expect(res.status()).toBe(200);
    expect(duration).toBeLessThan(PERF_BUDGET_MS);

    const body = await res.json();
    const validate = ajv.compile(productSchema);
    expect(validate(body)).toBe(true);

    expect(body).toMatchObject({
      id: expect.any(Number),
      title: expect.any(String),
      price: expect.any(Number),
      stock: expect.any(Number),
      category: expect.any(String)
    });
    expect(body.price).toBeGreaterThan(0);
    expect(body.rating).toBeGreaterThanOrEqual(0);
    expect(body.rating).toBeLessThanOrEqual(5);
  });

  test('@smoke list products returns paginated schema', async ({ productsApi }) => {
    const res = await productsApi.listProducts(10, 0);
    expect(res.status()).toBe(200);

    const body = await res.json();
    const validate = ajv.compile(paginatedProductsSchema);
    expect(validate(body)).toBe(true);

    expect(body.products.length).toBe(10);
    expect(body.total).toBeGreaterThan(0);
  });
});

test.describe('@regression @api Products - List & Filter', () => {
  test('@regression list products with limit', async ({ productsApi }) => {
    const res = await productsApi.listProducts(5);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.products.length).toBe(5);
    expect(body.limit).toBe(5);
  });

  test('@regression list products second page is different from first', async ({ productsApi }) => {
    const page1 = await (await productsApi.listProducts(5, 0)).json();
    const page2 = await (await productsApi.listProducts(5, 5)).json();
    expect(page1.products[0].id).not.toBe(page2.products[0].id);
  });

  test('@regression search products returns results with valid structure', async ({ productsApi }) => {
    const res = await productsApi.searchProducts('phone');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('products');
    expect(body.products.length).toBeGreaterThan(0);
    body.products.forEach((p: any) => {
      expect(p).toMatchObject({
        id: expect.any(Number),
        title: expect.any(String),
        price: expect.any(Number)
      });
    });
  });

  test('@regression get products by category', async ({ productsApi }) => {
    const res = await productsApi.getByCategory('smartphones');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('products');
    body.products.forEach((p: any) => {
      expect(p.category).toBe('smartphones');
    });
  });

  test('@regression list all categories returns array with slug and name', async ({ productsApi }) => {
    const res = await productsApi.listCategories();
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    body.forEach((cat: any) => {
      expect(cat).toHaveProperty('slug');
      expect(cat).toHaveProperty('name');
    });
  });
});

test.describe('@regression @api Products - CRUD', () => {
  test('@regression create product returns 201', async ({ productsApi }) => {
    const res = await productsApi.createProduct(ProductFactory.build({ title: 'Capstone Product' }));
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.title).toBe('Capstone Product');
    expect(body).toHaveProperty('id');
  });

  test('@regression update product with PUT', async ({ productsApi }) => {
    const res = await productsApi.updateProduct(1, ProductFactory.build({ title: 'Updated Product', price: 199.99 }));
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.title).toBe('Updated Product');
    expect(body.price).toBe(199.99);
  });

  test('@regression delete product returns isDeleted', async ({ productsApi }) => {
    const res = await productsApi.deleteProduct(1);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.isDeleted).toBe(true);
  });
});

test.describe('@regression @api Products - Validation', () => {
  test('@regression get non-existent product returns 404', async ({ productsApi }) => {
    const res = await productsApi.getProduct(999999);
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body).toHaveProperty('message');
  });

  test('@regression all listed products have required fields', async ({ productsApi }) => {
    const res = await productsApi.listProducts(10);
    const body = await res.json();
    body.products.forEach((p: any) => {
      expect(p).toMatchObject({
        id: expect.any(Number),
        title: expect.any(String),
        price: expect.any(Number)
      });
    });
  });

  test('@regression performance budget for single product GET under 800ms', async ({ productsApi }) => {
    const start = Date.now();
    const res = await productsApi.getProduct(1);
    const duration = Date.now() - start;
    expect(res.ok()).toBeTruthy();
    expect(duration).toBeLessThan(PERF_BUDGET_MS);
  });
});
