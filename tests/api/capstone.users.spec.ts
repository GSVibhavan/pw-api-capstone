import { test, expect } from '../../fixtures/api.fixture.js';
import { UserFactory } from '../../utils/dataFactory.js';
import { userSchema, paginatedUsersSchema } from '../../utils/schemas.js';
import Ajv from 'ajv';

const USERNAME = process.env.API_USERNAME || 'emilys';
const PASSWORD = process.env.API_PASSWORD || 'emilyspass';

const ajv = new Ajv();

test.describe('@smoke @api Users - CRUD', () => {
  test('@smoke create user returns 201 with correct fields', async ({ usersApi }) => {
    const res = await usersApi.createUser(UserFactory.build({ firstName: 'Capstone', lastName: 'User' }));
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toMatchObject({
      firstName: 'Capstone',
      lastName: 'User',
      age: expect.any(Number)
    });
    expect(body).toHaveProperty('id');
  });

  test('@smoke get user by ID returns valid schema', async ({ usersApi }) => {
    const res = await usersApi.getUser(1);
    expect(res.status()).toBe(200);
    const body = await res.json();

    const validate = ajv.compile(userSchema);
    expect(validate(body)).toBe(true);

    expect(body).toMatchObject({
      id: expect.any(Number),
      firstName: expect.any(String),
      lastName: expect.any(String),
      email: expect.any(String),
      age: expect.any(Number)
    });
    expect(body.email).toContain('@');
  });

  test('@regression update user with PUT', async ({ usersApi }) => {
    const res = await usersApi.updateUser(1, UserFactory.build({ firstName: 'Updated', lastName: 'Capstone' }));
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.firstName).toBe('Updated');
    expect(body.lastName).toBe('Capstone');
    expect(body).toHaveProperty('id');
  });

  test('@regression patch user with PATCH', async ({ usersApi }) => {
    const res = await usersApi.patchUser(1, { age: 35 });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.age).toBe(35);
  });

  test('@regression delete user returns isDeleted flag', async ({ usersApi }) => {
    const res = await usersApi.deleteUser(1);
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.isDeleted).toBe(true);
    expect(body).toHaveProperty('deletedOn');
  });
});

test.describe('@regression @api Users - List & Search', () => {
  test('@regression list users with pagination', async ({ usersApi }) => {
    const res = await usersApi.listUsers(5, 0);
    expect(res.status()).toBe(200);
    const body = await res.json();

    const validate = ajv.compile(paginatedUsersSchema);
    expect(validate(body)).toBe(true);

    expect(body.users.length).toBe(5);
    expect(body.limit).toBe(5);
    expect(body.skip).toBe(0);
    expect(body.total).toBeGreaterThan(0);
  });

  test('@regression list users second page is different from first', async ({ usersApi }) => {
    const page1 = await (await usersApi.listUsers(5, 0)).json();
    const page2 = await (await usersApi.listUsers(5, 5)).json();
    expect(page1.users[0].id).not.toBe(page2.users[0].id);
  });

  test('@regression search users by name', async ({ usersApi }) => {
    const res = await usersApi.searchUsers('John');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body).toHaveProperty('users');
    expect(Array.isArray(body.users)).toBe(true);
  });
});

test.describe('@smoke @api Auth - Login & Get User by ID', () => {
  test('@smoke login then getMe returns authenticated user ID', async ({ authApi }) => {
    const loginRes = await authApi.login(USERNAME, PASSWORD);
    expect(loginRes.status()).toBe(200);

    const { accessToken } = await loginRes.json();
    expect(typeof accessToken).toBe('string');
    expect(accessToken.length).toBeGreaterThan(0);

    const meRes = await authApi.getMe(accessToken);
    expect(meRes.status()).toBe(200);

    const me = await meRes.json();
    expect(me).toMatchObject({
      id: expect.any(Number),
      firstName: expect.any(String),
      lastName: expect.any(String),
      email: expect.any(String)
    });
    expect(me.id).toBeGreaterThan(0);
    expect(me.email).toContain('@');
  });

  test('@regression login with invalid credentials returns 400', async ({ authApi }) => {
    const res = await authApi.login('wronguser', 'wrongpass');
    expect(res.status()).toBe(400);
    const body = await res.json();
    expect(body).toHaveProperty('message');
  });
});

test.describe('@regression @api Users - Validation', () => {
  test('@regression get non-existent user returns 404', async ({ usersApi }) => {
    const res = await usersApi.getUser(999999);
    expect(res.status()).toBe(404);
    const body = await res.json();
    expect(body).toHaveProperty('message');
  });

  test('@regression create user with minimal fields', async ({ usersApi }) => {
    const res = await usersApi.createUser(UserFactory.build());
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body).toHaveProperty('id');
  });
});
