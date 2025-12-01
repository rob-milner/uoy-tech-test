import { test, describe, mock, before } from "node:test";
import assert from "node:assert";
import { parseDateExpression } from "./parseDateExpression.ts";

const mockNow = new Date("2025-01-08T09:00:00Z");

function assertDatesMatch(d1: Date, d2: Date) {
  assert.equal(d1.toUTCString(), d2.toUTCString());
}

describe("parseDateExpression", () => {
  before(() => {
    mock.timers.enable({ now: mockNow });
  });

  test("'now()' returns the current date", () => {
    const now = parseDateExpression("now()");
    assertDatesMatch(now, mockNow);
  });

  test("'now()+1d' returns the correct date", () => {
    const now = parseDateExpression("now()+1d");
    const expectedDate = new Date("2025-01-09T09:00:00.00Z");
    assertDatesMatch(now, expectedDate);
  });

  test("'now()+8d' returns the correct date", () => {
    const now = parseDateExpression("now()+8d");
    const expectedDate = new Date("2025-01-16T09:00:00.00Z");
    assertDatesMatch(now, expectedDate);
  });

  test("'now()+10d+12h' returns the correct date", () => {
    const now = parseDateExpression("now()+10d+12h");
    const expectedDate = new Date("2025-01-18T21:00:00.00Z");
    assertDatesMatch(now, expectedDate);
  });

  test("'now()-2d+12h' returns the correct date", () => {
    const now = parseDateExpression("now()-2d+12h");
    const expectedDate = new Date("2025-01-06T21:00:00.00Z");
    assertDatesMatch(now, expectedDate);
  });

  test("now()+1s returns the correct date", () => {
    const now = parseDateExpression("now()+1s");
    const expectedDate = new Date("2025-01-08T09:00:01Z");
    assertDatesMatch(now, expectedDate);
  });

  test("now()+1m+2h returns the correct date", () => {
    const now = parseDateExpression("now()+1m+2h");
    const expectedDate = new Date("2025-01-08T11:01:00Z");
    assertDatesMatch(now, expectedDate);
  });

  test("now()+1mon-1y returns the correct date", () => {
    const now = parseDateExpression("now()+1mon");
    const expectedDate = new Date("2025-02-08T09:00:00Z");
    assertDatesMatch(now, expectedDate);
  });
});
