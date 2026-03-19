# Playwright API Capstone — Day 7

End-to-end API test suite built with Playwright Test targeting [DummyJSON](https://dummyjson.com).

## Project Structure

```
pw-api-capstone/
├── .github/workflows/ci.yml       # GitHub Actions CI pipeline
├── fixtures/
│   └── api.fixture.ts             # Extended fixtures (usersApi, productsApi, authApi)
├── tests/api/
│   ├── capstone.users.spec.ts     # Users module - CRUD, pagination, search, validation
│   └── capstone.products.spec.ts  # Products module - schema, filter, CRUD, performance
├── utils/
│   ├── apiClient.ts               # Base ApiClient + UsersApi, ProductsApi, AuthApi
│   ├── dataFactory.ts             # UserFactory, ProductFactory builders
│   └── schemas.ts                 # Reusable AJV JSON schemas
├── .env                           # Local credentials (not committed)
├── global-setup.ts                # Auth token fetch before test run
└── playwright.config.ts           # Playwright configuration
```

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install --with-deps
```

## Environment Variables

| Variable       | Description     | Default                 |
|----------------|-----------------|-------------------------|
| `BASE_URL`     | API base URL    | `https://dummyjson.com` |
| `API_USERNAME` | Login username  | `emilys`                |
| `API_PASSWORD` | Login password  | `emilyspass`            |

## Running Tests

```bash
# Run all tests
npm test

# Run smoke tests only
npm run test:smoke

# Run regression tests only
npm run test:regression

# Open UI mode
npm run test:ui

# View HTML report
npm run report
```

## Tags

| Tag           | Description                    |
|---------------|--------------------------------|
| `@smoke`      | Critical path, fast tests      |
| `@regression` | Full regression suite          |
| `@api`        | All API tests                  |

## Reports

| Format  | Path                      |
|---------|---------------------------|
| HTML    | `playwright-report/`      |
| JUnit   | `reports/junit.xml`       |
| JSON    | `reports/results.json`    |

## API Coverage

### Users (11 tests)
- Create, Get, Update (PUT), Patch, Delete
- List with pagination (limit + skip)
- Search by name
- Schema validation with AJV
- 404 for invalid ID
- Bulk creation with factory

### Products (12 tests)
- Get by ID with schema validation
- List with pagination schema validation
- Performance budget < 800ms
- Search, category filter, list categories
- Create, Update, Delete
- 404 for invalid ID
- All items have required fields
