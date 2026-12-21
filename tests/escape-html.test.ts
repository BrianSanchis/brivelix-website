import { describe, expect, it } from "vitest";
import { escapeHtml } from "@/lib/escape-html";

describe("escapeHtml", () => {
  it("échappe les caractères HTML dangereux", () => {
    expect(escapeHtml(`<script>alert("x")</script> & 'y'`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;y&#39;",
    );
  });

  it("laisse le texte ordinaire intact", () => {
    expect(escapeHtml("Une plateforme SaaS à Lyon")).toBe("Une plateforme SaaS à Lyon");
  });
});
