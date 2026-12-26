import assert from "node:assert/strict";
import { test } from "node:test";
import { mailLink } from "./mail-link.ts";

test("keeps the lines and special signs of an email", () => {
  assert.equal(
    mailLink("test@example.com", { subject: "Q&A", text: "Hi Ana,\n\n50% done?\r\nBye" }),
    "mailto:test@example.com?subject=Q%26A&body=Hi%20Ana%2C%0D%0A%0D%0A50%25%20done%3F%0D%0ABye",
  );
});
