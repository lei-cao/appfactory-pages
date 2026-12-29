import assert from "node:assert/strict";
import { test } from "node:test";
import { analyticsDisabledFor } from "../src/lib/analytics.ts";

test("Café visitors stay out of analytics on both public and path URLs", () => {
  for (const lang of ["", "/en", "/zh-cn", "/zh-tw"]) {
    for (const path of ["", "/privacy", "/support", "/terms"]) {
      assert.equal(analyticsDisabledFor(lang + path || "/", "capybara-cafe.appfactory.sg"), true);
      assert.equal(analyticsDisabledFor(lang + "/apps/capybara-cafe" + path), true);
    }
  }
  assert.equal(analyticsDisabledFor("/zh-cn/privacy", "kitchen-life.appfactory.sg"), false);
  assert.equal(analyticsDisabledFor("/apps/capybara-cafe-2"), false);
});
