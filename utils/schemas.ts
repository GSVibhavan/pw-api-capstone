export const userSchema = {
  type: 'object',
  required: ['id', 'firstName', 'lastName', 'email', 'age'],
  properties: {
    id: { type: 'number' },
    firstName: { type: 'string', minLength: 1 },
    lastName: { type: 'string', minLength: 1 },
    email: { type: 'string', pattern: '^[^@]+@[^@]+\\.[^@]+$' },
    age: { type: 'number', minimum: 0, maximum: 150 },
    phone: { type: 'string' },
    address: {
      type: 'object',
      properties: {
        city: { type: 'string' },
        state: { type: 'string' },
        postalCode: { type: 'string' }
      }
    }
  }
};

export const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'stock', 'category'],
  properties: {
    id: { type: 'number' },
    title: { type: 'string', minLength: 1 },
    description: { type: 'string' },
    price: { type: 'number', minimum: 0 },
    rating: { type: 'number', minimum: 0, maximum: 5 },
    stock: { type: 'number', minimum: 0 },
    category: { type: 'string' },
    tags: { type: 'array', items: { type: 'string' } },
    thumbnail: { type: 'string' }
  }
};

export const paginatedUsersSchema = {
  type: 'object',
  required: ['users', 'total', 'skip', 'limit'],
  properties: {
    users: { type: 'array', items: { type: 'object' } },
    total: { type: 'number' },
    skip: { type: 'number' },
    limit: { type: 'number' }
  }
};

export const paginatedProductsSchema = {
  type: 'object',
  required: ['products', 'total', 'skip', 'limit'],
  properties: {
    products: { type: 'array', items: { type: 'object' } },
    total: { type: 'number' },
    skip: { type: 'number' },
    limit: { type: 'number' }
  }
};
