# E-commerce User Registration API

`POST /users` with JSON body `{ "name": "...", "email": "..." }`

## Run tests locally
1. Create a PostgreSQL database named `ecommerce_test`.
2. Set `DATABASE_URL` if your credentials differ from `postgres:postgres@localhost:5432`.
3. Run `npm install` then `npm test`.

GitHub Actions runs the tests on every push (`.github/workflows/test.yml`).
