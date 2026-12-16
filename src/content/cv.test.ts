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
      expect(cv.title).toBe("TS Backend Developer · Tech Lead");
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

  it("lists AI assistants first in Other skills", () => {
    expect(cvByLocale.en.skills.other[0]).toBe("AI assistants & orchestrators");
    expect(cvByLocale.ru.skills.other[0]).toBe("ИИ-ассистенты и оркестраторы");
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
    expect(ru.map((e) => e.period)).toEqual(en.map((e) => e.period));
    expect(ru.map((e) => e.url)).toEqual(en.map((e) => e.url));
  });
});
