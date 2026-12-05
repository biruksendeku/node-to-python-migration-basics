import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";

import app from "../src/app.js";

async function withServer(run) {
  const server = app.listen(0);
  await once(server, "listening");

  try {
    const address = server.address();
    assert(address && typeof address !== "string");
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }
}

test("GET / returns a greeting", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { message: "Hello World" });
  });
});

test("GET /users/:id returns the requested user ID", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/users/42`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { userId: "42" });
  });
});
