import { strict as assert } from "node:assert";
import { test } from "node:test";
import { detectLocale } from "./locale";

test("cookie wins over Accept-Language", () => {
  assert.equal(detectLocale("zh-CN,zh;q=0.9", "en"), "en");
  assert.equal(detectLocale("en-US,en;q=0.9", "zh"), "zh");
});

test("ignores invalid cookie values", () => {
  assert.equal(detectLocale("en-US", "fr"), "en");
  assert.equal(detectLocale(null, "de"), "zh");
});

test("detects Chinese variants", () => {
  assert.equal(detectLocale("zh"), "zh");
  assert.equal(detectLocale("zh-CN"), "zh");
  assert.equal(detectLocale("zh-TW,zh;q=0.8"), "zh");
  assert.equal(detectLocale("zh-HK"), "zh");
  assert.equal(detectLocale("zh-Hans-CN"), "zh");
});

test("detects English variants", () => {
  assert.equal(detectLocale("en"), "en");
  assert.equal(detectLocale("en-US,en;q=0.9"), "en");
  assert.equal(detectLocale("en-GB"), "en");
});

test("uses quality values", () => {
  assert.equal(detectLocale("en;q=0.7,zh-CN;q=0.9"), "zh");
  assert.equal(detectLocale("zh;q=0.8,en-US;q=0.9"), "en");
});

test("falls back to Chinese when unsupported or missing", () => {
  assert.equal(detectLocale(null), "zh");
  assert.equal(detectLocale(""), "zh");
  assert.equal(detectLocale("ja,ko"), "zh");
  assert.equal(detectLocale("*"), "zh");
});

test("picks the first supported language in the list", () => {
  assert.equal(detectLocale("ja,en;q=0.8"), "en");
  assert.equal(detectLocale("ko,zh-CN;q=0.6,en;q=0.4"), "zh");
});
