// Unit tests for the site's logic and content. Run with: npm test
// Uses Node's built-in test runner and its TypeScript type stripping, so no extra packages are needed.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { emptyFields, enquiryMessage, pickService, validateEnquiry, waAppLink, waWebLink } from "../src/lib/enquiry.ts";
import { clients, film, films, nav, projects, services, site, stats, whatsappLink } from "../src/data/site.ts";

const good = { name: "Asha", company: "", email: "asha@example.com", phone: "", service: "SEO", description: "A new website for our clinic." };
const PUBLIC = path.join(process.cwd(), "public");

describe("validateEnquiry", () => {
  test("accepts a complete enquiry", () => assert.deepEqual(validateEnquiry(good), {}));
  test("accepts phone instead of email", () => assert.deepEqual(validateEnquiry({ ...good, email: "", phone: "+91 98765 43210" }), {}));
  test("rejects an empty form on every required field", () => {
    assert.deepEqual(Object.keys(validateEnquiry(emptyFields)).sort(), ["description", "email", "name", "service"]);
  });
  test("rejects a name of only spaces", () => assert.ok(validateEnquiry({ ...good, name: "   " }).name));
  test("rejects malformed emails", () => {
    for (const email of ["asha", "asha@", "@x.com", "asha@x", "a b@x.com", "asha@x .com"]) assert.ok(validateEnquiry({ ...good, email }).email, email);
  });
  test("rejects phone numbers with fewer than 10 digits", () => {
    assert.ok(validateEnquiry({ ...good, phone: "12345" }).phone);
    assert.ok(validateEnquiry({ ...good, phone: "abc-def-ghij" }).phone);
    assert.equal(validateEnquiry({ ...good, phone: "98765 43210" }).phone, undefined);
  });
  test("rejects a description under 10 characters", () => assert.ok(validateEnquiry({ ...good, description: "  short  " }).description));
});

describe("enquiryMessage", () => {
  test("lists every field and marks empty optional ones", () => {
    const m = enquiryMessage(good);
    assert.match(m, /Name: Asha/);
    assert.match(m, /Company: -/);
    assert.match(m, /Phone: -/);
    assert.match(m, /Service: SEO/);
  });
});

describe("pickService (the ?service= link parameter)", () => {
  const names = services.map((s) => s.name);
  test("keeps a real service", () => assert.equal(pickService("SEO", names), "SEO"));
  test("drops missing, unknown and crafted values", () => {
    for (const v of [null, "", "seo", "Hacked", "<img src=x onerror=alert(1)>", "\"><script>alert(1)</script>", "__proto__", "constructor", "SEO\u0000"])
      assert.equal(pickService(v, names), "", String(v));
  });
});

describe("WhatsApp links", () => {
  const hostile = "hi&phone=10000000000&text=evil#frag\n<script>alert(1)</script> % ? / ‮";
  for (const [label, make] of [["app", waAppLink], ["web", waWebLink], ["wa.me", (_p, t) => whatsappLink(t)]]) {
    test(`${label}: typed text cannot change the number or add parameters`, () => {
      const u = new URL(make(site.phoneRaw, hostile));
      assert.equal(u.hash, "");
      assert.equal(u.searchParams.get("text"), hostile);
      assert.deepEqual([...u.searchParams.keys()].filter((k) => k !== "text"), label === "wa.me" ? [] : ["phone"]);
      if (label !== "wa.me") assert.equal(u.searchParams.get("phone"), site.phoneRaw);
      else assert.equal(u.pathname, `/${site.phoneRaw}`);
    });
  }
  test("links go to WhatsApp only", () => {
    assert.equal(new URL(waWebLink(site.phoneRaw, "x")).origin, "https://web.whatsapp.com");
    assert.equal(new URL(whatsappLink()).origin, "https://wa.me");
    assert.ok(waAppLink(site.phoneRaw, "x").startsWith("whatsapp://send?"));
  });
});

describe("site content", () => {
  test("contact details are well formed", () => {
    assert.match(site.phoneRaw, /^\d{12}$/);
    assert.equal(site.email, "admin@thecreativeworks.in");
    assert.equal(new URL(site.url).protocol, "https:");
  });
  test("17 services with unique names, each in a pillar", () => {
    assert.equal(services.length, 17);
    assert.equal(new Set(services.map((s) => s.name)).size, services.length);
    for (const s of services) assert.ok(["Creativity", "Technology", "Growth"].includes(s.pillar), s.name);
    assert.equal(services[0].name === "AI Voice Agent" || services.some((s) => s.name === "AI Voice Agent"), true);
  });
  test("stats show the agreed numbers (entries without a value are hidden)", () => {
    assert.deepEqual(stats.filter((s) => s.value).map((s) => s.value), ["100+", "10+", "17+"]);
  });
  test("project slugs are unique and URL safe", () => {
    const slugs = projects.map((p) => p.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const s of slugs) assert.match(s, /^[a-z0-9-]+$/);
  });
  test("only the four authorised clients are listed", () => {
    assert.deepEqual(clients.map((c) => c.slug).sort(), ["adigas-yatra", "mind-and-body-wellness", "sds-tourism", "sevarpane"]);
  });
  test("external links use https", () => {
    for (const p of projects) if (p.live) assert.equal(new URL(p.live).protocol, "https:", p.slug);
    for (const v of Object.values(site.social)) if (v) assert.equal(new URL(v).protocol, "https:");
  });
  test("nav links are internal", () => {
    for (const n of nav) assert.ok(n.href.startsWith("/") && !n.href.startsWith("//"), n.href);
  });
  test("film() builds paths inside the project's folder", () => {
    assert.deepEqual(film("a", "b", "T", "K"), { id: "b", title: "T", kind: "K", src: "/work/a/b.mp4", loop: "/work/a/b-loop.mp4", poster: "/work/a/b.webp" });
  });
  test("every film id is unique", () => {
    const ids = films.map((f) => f.src);
    assert.equal(new Set(ids).size, ids.length);
  });
  test("every referenced file exists in /public", () => {
    const files = [];
    for (const p of projects) {
      if (p.logo) files.push(p.logo.src);
      if (p.media?.poster) files.push(p.media.poster);
      for (const i of p.media?.images ?? []) files.push(i);
      for (const f of p.films ?? []) files.push(f.src, f.loop, f.poster);
    }
    const missing = files.filter((f) => !fs.existsSync(path.join(PUBLIC, f)));
    assert.deepEqual(missing, []);
  });
});
