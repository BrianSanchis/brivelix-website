import { describe, expect, it, vi } from "vitest";
import { emptyAnswers } from "@/lib/brief-schema";

vi.mock("server-only", () => ({}));
const { renderHtml, renderText } = await import("@/lib/email");

describe("rendu de l’email de brief", () => {
  const answers = {
    ...emptyAnswers(),
    name: `<script>alert("x")</script>`,
    description: "Ligne 1\nLigne 2 & <b>gras</b>",
  };

  it("échappe tout le HTML saisi par le prospect", () => {
    const html = renderHtml(answers);
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<b>gras</b>");
    expect(html).toContain("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;");
    expect(html).toContain("Ligne 2 &amp; &lt;b&gt;gras&lt;/b&gt;");
  });

  it("produit une version texte lisible", () => {
    const text = renderText(answers);
    expect(text).toContain("## ");
    expect(text).toContain(`Nom et prénom : <script>alert("x")</script>`);
  });
});

describe("ordre des sections de l’email", () => {
  it("place les coordonnées du prospect en premier", () => {
    const text = renderText({ ...emptyAnswers(), email: "a@b.fr" });
    expect(text.split("\n")[0]).toBe("## Vous");
  });
});
