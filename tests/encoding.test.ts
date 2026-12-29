import { test } from "node:test";
import assert from "node:assert/strict";
import {
  formatJson,
  encodeBase64,
  decodeBase64,
  decodeJwt,
  convertText,
} from "../src/lib/encoding";
test("JSON formats valid input and rejects invalid input", () => {
  assert.equal(formatJson('{"hello":1}'), '{\n  "hello": 1\n}');
  assert.throws(() => formatJson("{"));
});
test("Base64 round-trips Unicode", () => {
  const source = "Hello 🌍 తెలుగు";
  assert.equal(decodeBase64(encodeBase64(source)), source);
});
test("URL conversion round-trips special characters", () => {
  const source = "a&b=hello world?";
  assert.equal(
    convertText("URL decode", convertText("URL encode", source)),
    source,
  );
});
test("JWT decoder does not claim signature validity", () => {
  const t =
    encodeBase64('{"alg":"none"}').replace(/=/g, "") +
    "." +
    encodeBase64('{"sub":"demo"}').replace(/=/g, "") +
    ".fake";
  assert.equal(JSON.parse(decodeJwt(t)).signatureVerified, false);
  assert.throws(() => decodeJwt("invalid"));
});
