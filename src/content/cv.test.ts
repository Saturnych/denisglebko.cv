import { describe, expect, it } from "vitest";
import { cvByLocale, locales, type Locale } from "./cv.ts";

describe("cv content", () => {
  it("exposes en and ru locales", () => {
    expect(locales).toEqual(["en", "ru"]);
    expect(Object.keys(cvByLocale).sort()).toEqual(["en", "ru"]);
  });

  it.each(locales)(
    "%s has required identity and contacts",
    (locale: Locale) => {
      const cv = cvByLocale[locale];
      expect(cv.name.length).toBeGreaterThan(0);
      expect(cv.title).toBe("TS Fullstack Developer · Tech Lead");
      expect(cv.contacts.email).toContain("@");
      expect(cv.contacts.website).toBe("https://denisglebko.cv");
      expect(cv.contacts.github).toMatch(/^https:\/\//);
      expect(cv.contacts.linkedin).toMatch(/^https:\/\//);
    },
  );

  it.each(locales)(
    "%s experience entries have company, role, period, bullets",
    (locale) => {
      const { experience } = cvByLocale[locale];
      expect(experience.length).toBeGreaterThan(0);
      for (const job of experience) {
        expect(job.company.length).toBeGreaterThan(0);
        expect(job.role.length).toBeGreaterThan(0);
        expect(job.period.length).toBeGreaterThan(0);
        expect(job.bullets.length).toBeGreaterThan(0);
        if (job.url) expect(job.url).toMatch(/^https:\/\//);
      }
    },
  );

  it("lists AI assistants first in the AI skills block", () => {
    expect(cvByLocale.en.skills.ai[0]).toBe("AI assistants & orchestrators");
    expect(cvByLocale.ru.skills.ai[0]).toBe("ИИ-ассистенты и оркестраторы");
    expect(cvByLocale.en.skills.other).not.toContain(
      "AI assistants & orchestrators",
    );
  });

  it("exposes agent-harness keywords for ATS / AI screening", () => {
    for (const locale of locales) {
      const keys = cvByLocale[locale].aiKeywords;
      for (const term of [
        "agent harness",
        "MCP",
        "Cursor Agents",
        "Claude Code",
        "LangGraph",
        "CrewAI",
        "AutoGen",
      ]) {
        expect(keys).toContain(term);
      }
    }
  });

  it("keeps Web-EXPRESS IDC on https://web-ex.ru/", () => {
    for (const locale of locales) {
      const job = cvByLocale[locale].experience.find((e) =>
        e.company.toLowerCase().includes("web-express"),
      );
      expect(job?.url).toBe("https://web-ex.ru/");
    }
  });

  it.each(locales)("%s exposes PDF download UI labels", (locale) => {
    const { ui } = cvByLocale[locale];
    expect(ui.downloadPdf.length).toBeGreaterThan(0);
    expect(ui.downloadPdfEn).toMatch(/EN/i);
    expect(ui.downloadPdfRu).toMatch(/RU/i);
  });

  it("keeps EN/RU experience length, periods, and urls aligned", () => {
    const en = cvByLocale.en.experience;
    const ru = cvByLocale.ru.experience;
    expect(ru.length).toBe(en.length);
    expect(ru.map((e) => e.period.replace("н.в.", "present"))).toEqual(
      en.map((e) => e.period),
    );
    expect(ru.map((e) => e.url)).toEqual(en.map((e) => e.url));
  });

  it("matches LinkedIn experience titles and current Web3Eco tenure", () => {
    const en = cvByLocale.en.experience;
    expect(en[0]).toMatchObject({
      company: "Web3Eco",
      role: "Full Stack Engineer",
      period: "08/2025 — present",
    });
    expect(en[1].role).toBe("Technical Lead");
    expect(en[2]).toMatchObject({
      company: "Peredelano Startups",
      role: "Lead Developer",
    });
    expect(en[5].role).toBe("Senior Backend Developer / Team Lead");
    expect(en[7]).toMatchObject({
      company: "Web-EXPRESS IDC",
      role: "Web Dev / Team Lead",
      period: "07/2004 — 03/2020",
    });
  });
});
