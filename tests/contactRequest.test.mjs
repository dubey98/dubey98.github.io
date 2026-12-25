import assert from "node:assert/strict";
import test from "node:test";
import { submitContact } from "../lib/contactRequest.mjs";

test("returns sent after a successful mocked request", async () => {
  const controller = new AbortController();
  const details = { name: "Test", email: "test@example.com", message: "Hello" };
  const result = await submitContact(async (url, body, options) => {
    assert.equal(url, "/mock-contact");
    assert.deepEqual(body, details);
    assert.equal(options.signal, controller.signal);
  }, "/mock-contact", details, controller.signal);

  assert.equal(result, "sent");
});

test("returns failed after a mocked server error", async () => {
  const controller = new AbortController();
  const result = await submitContact(async () => {
    throw new Error("Mock server error");
  }, "/mock-contact", {}, controller.signal);

  assert.equal(result, "failed");
});

test("returns cancelled when a mocked request is aborted", async () => {
  const controller = new AbortController();
  const request = submitContact((url, body, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(new Error("Mock cancellation")), { once: true });
  }), "/mock-contact", {}, controller.signal);

  controller.abort();
  assert.equal(await request, "cancelled");
});
