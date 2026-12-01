import test from "node:test";
import assert from "node:assert/strict";
import { loadConfig } from "../config/loader.js";

test("config loader returns safe local UI defaults", () => {
  const config = loadConfig("/path/that/does/not/exist");
  assert.equal(config.uiHost, "127.0.0.1");
  assert.equal(config.uiPort, 3000);
});
