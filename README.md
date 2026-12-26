# Assignment 2 - Web Application Architecture with Express

A JSON REST API for **movies**, built with Express 5 in an MVC structure with custom middleware. Data is stored in a JSON file.

## Student

|                  |                            |
| ---------------- | -------------------------- |
| Full name        | Demezhan Kaidar            |
| Group            | SE-2533                    |
| Last digit of ID | 2                          |
| Variant          | 2 - Movies (`/api/movies`) |

## Install and run

Requires Node.js 22 or newer and npm.

```bash
npm install     # installs Express
npm start       # starts the server on http://localhost:3000
npm run dev     # starts the server with auto-restart (node --watch)
```

The server listens on `process.env.PORT`, or on port `3000` if it is not set.

## Endpoints

| Method | Path              | Description                                   | Success          | Errors   |
| ------ | ----------------- | --------------------------------------------- | ---------------- | -------- |
| GET    | `/`               | API info                                      | 200              | -        |
| GET    | `/api/movies`     | List movies, optional filter `?genre=<value>` | 200              | -        |
| GET    | `/api/movies/:id` | Get one movie                                 | 200              | 404      |
| POST   | `/api/movies`     | Create a movie                                | 201 + `Location` | 400      |
| PUT    | `/api/movies/:id` | Replace a movie                               | 200              | 400, 404 |
| PATCH  | `/api/movies/:id` | Update only the fields sent                   | 200              | 400, 404 |
| DELETE | `/api/movies/:id` | Delete a movie                                | 204              | 404      |

An unsupported method on a known path returns 405 with an `Allow` header. An unknown path returns 404. Invalid JSON returns 400. Any other error returns 500 with a generic message and the request ID.

## Movie fields

| Field    | Type    | Rules                    |
| -------- | ------- | ------------------------ |
| `title`  | string  | required, non-empty      |
| `genre`  | string  | required, non-empty      |
| `year`   | integer | 1888 to the current year |
| `rating` | number  | 0 to 10                  |

## Architecture

A request first passes through the request ID, logger and `express.json()` middleware. The router then matches the method and path, and for POST, PUT and PATCH it runs the validation middleware before the controller. The controller reads `req`, calls the model, chooses the status code and sends the JSON response. The model is the only layer that reads and writes `data/movies.json`, and it also holds the validation rules. Unknown paths reach the not-found middleware, and errors go to the centralized error handler.

## What Express replaced

In Assignment 1 I wrote these by hand:

1. Route matching with regular expressions; now `express.Router()` does it.
2. Reading the ID from the URL with a regex group; now it is in `req.params.id`.
3. Parsing the query string with `new URL()`; now it is in `req.query`.
4. Reading the request body from the stream and parsing it; now `express.json()` does it.
5. The `sendJson()` helper with `writeHead` and `end`; now `res.status().json()`.
6. One large `try/catch` for async errors; Express 5 passes them to the error handler.

## Testing

Import `postman/assignment2.postman_collection.json` into Postman and run it with the server started.

## AI usage statement

I used Claude (Anthropic) for the following:

- explaining the assignment, Express and the MVC structure step by step;
- code examples and ready code, including `app.js`, the router and the middleware;
- finding and fixing errors, and Git commands;
- writing this README.
