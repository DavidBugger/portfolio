import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  ALL_PROJECTS,
  ARCHIVE_PROJECTS,
  BRAND,
  CONTACT_CHANNELS,
  CONTACT_DETAILS,
  FEATURED_PROJECTS,
  HERO_WORK_PREVIEW,
  NAV_LINKS,
  SERVICES,
  SOCIAL_LINKS,
  TECHNICAL_EXPERTISE,
  VERIFIED_STATS,
  WORK_PROCESS,
  filterProjectsByCategory,
  getDisplayHost,
  getNextSlideIndex,
  getPrevSlideIndex,
  getProjectCategories,
  getProjectSlides,
  getShowcaseSurface,
  isPortraitMobileSlide,
  isPreframedMobileSlide,
  isValidExternalUrl,
  resolveVisibleProjects,
} from "../src/lib/portfolio-data.ts";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");

test("FEATURED_PROJECTS preserves the 11 prioritized projects in exact user-specified order", () => {
  assert.equal(FEATURED_PROJECTS.length, 11);
  assert.deepEqual(
    FEATURED_PROJECTS.map((project) => project.slug),
    [
      "oya-riyders",
      "vendrush",
      "eventafrika",
      "auto-rentals",
      "nuri",
      "gonar-lafiya",
      "camplearn",
      "bauchi-bece-portal",
      "zambis-petroleum",
      "zac-motors",
      "chatbot-pro",
    ]
  );

  // Ensure adjacent featured plates always alternate surface tone
  for (let i = 1; i < FEATURED_PROJECTS.length; i += 1) {
    assert.notEqual(
      FEATURED_PROJECTS[i].surface,
      FEATURED_PROJECTS[i - 1].surface,
      `Adjacent featured projects ${FEATURED_PROJECTS[i - 1].slug} and ${FEATURED_PROJECTS[i].slug} must not share a surface`
    );
  }
});

test("ALL_PROJECTS preserves all 17 unified real projects with unique IDs and slugs", () => {
  assert.equal(ARCHIVE_PROJECTS.length, 6);
  assert.equal(ALL_PROJECTS.length, 17);

  const ids = new Set(ALL_PROJECTS.map((project) => project.id));
  const slugs = new Set(ALL_PROJECTS.map((project) => project.slug));
  assert.equal(ids.size, ALL_PROJECTS.length);
  assert.equal(slugs.size, ALL_PROJECTS.length);
});

test("every project image, screenshot, hero cutout, and resume file exists in public/", () => {
  const assetPaths = new Set<string>([BRAND.heroCutoutImage, BRAND.resumePath]);

  for (const project of ALL_PROJECTS) {
    assetPaths.add(project.image);
    for (const screenshot of project.screenshots ?? []) {
      assetPaths.add(screenshot);
    }
  }

  for (const relativeAssetPath of assetPaths) {
    assert.ok(
      relativeAssetPath.startsWith("/"),
      `Expected leading slash on asset path: ${relativeAssetPath}`
    );
    const fullPath = path.join(PUBLIC_DIR, relativeAssetPath.slice(1));
    assert.ok(fs.existsSync(fullPath), `Missing public asset on disk: ${relativeAssetPath}`);
  }
});

test("all external URLs across projects, contact, and social links are valid HTTP(S) URLs", () => {
  for (const project of ALL_PROJECTS) {
    if (project.liveUrl !== undefined) {
      assert.ok(
        isValidExternalUrl(project.liveUrl),
        `Invalid liveUrl for ${project.title}: ${project.liveUrl}`
      );
    }
    if (project.appStoreUrl !== undefined) {
      assert.ok(
        isValidExternalUrl(project.appStoreUrl),
        `Invalid appStoreUrl for ${project.title}: ${project.appStoreUrl}`
      );
    }
    if (project.playStoreUrl !== undefined) {
      assert.ok(
        isValidExternalUrl(project.playStoreUrl),
        `Invalid playStoreUrl for ${project.title}: ${project.playStoreUrl}`
      );
    }
    if (project.githubUrl !== undefined) {
      assert.ok(
        isValidExternalUrl(project.githubUrl),
        `Invalid githubUrl for ${project.title}: ${project.githubUrl}`
      );
    }
    assert.ok(
      isValidExternalUrl(project.liveUrl) ||
      isValidExternalUrl(project.appStoreUrl) ||
      isValidExternalUrl(project.playStoreUrl) ||
      isValidExternalUrl(project.githubUrl) ||
      Boolean(project.statusBadge && project.statusBadge.trim().length > 0),
      `Project ${project.title} must expose at least one valid external link or statusBadge`
    );
  }

  assert.ok(isValidExternalUrl(CONTACT_DETAILS.calendlyEmbedUrl));
  assert.ok(isValidExternalUrl(CONTACT_DETAILS.calendlyUrl));
  assert.ok(isValidExternalUrl(CONTACT_DETAILS.whatsappUrl));

  for (const social of SOCIAL_LINKS) {
    assert.ok(isValidExternalUrl(social.href), `Invalid social link: ${social.name}`);
  }
});

test("isValidExternalUrl rejects unsafe, empty, placeholder, and non-HTTP URLs", () => {
  assert.equal(isValidExternalUrl(undefined), false);
  assert.equal(isValidExternalUrl(""), false);
  assert.equal(isValidExternalUrl("#"), false);
  assert.equal(isValidExternalUrl("/projects/nuri.png"), false);
  assert.equal(isValidExternalUrl("javascript:alert(1)"), false);
  assert.equal(isValidExternalUrl("mailto:devdavesolutions@gmail.com"), false);
  assert.equal(isValidExternalUrl("ftp://example.com/file"), false);
  assert.equal(isValidExternalUrl("not-a-url"), false);
  assert.equal(isValidExternalUrl("https://devdave-portfolio.vercel.app/"), true);
});

test("verified statistics preserve existing portfolio figures without invented metrics", () => {
  assert.deepEqual(
    VERIFIED_STATS.map((stat) => stat.value),
    ["33+", "5+", "30+"]
  );
});

test("HERO_WORK_PREVIEW exposes the 4 real above-the-fold projects in Oya -> VendRush -> EventAfrika -> Auto Rentals order", () => {
  assert.equal(HERO_WORK_PREVIEW.length, 4);
  assert.deepEqual(
    HERO_WORK_PREVIEW.map((project) => project.slug),
    ["oya-riyders", "vendrush", "eventafrika", "auto-rentals"]
  );
  for (const project of HERO_WORK_PREVIEW) {
    assert.ok(isValidExternalUrl(project.liveUrl));
    assert.ok(project.heroTagline && project.heroTagline.length > 0);
  }
});

test("navigation, expertise, services, work process, and contact match required structure", () => {
  assert.deepEqual(
    NAV_LINKS.map((item) => item.label),
    ["Expertise", "About", "Services", "Work", "Contact"]
  );

  assert.deepEqual(
    TECHNICAL_EXPERTISE.map((cat) => `${cat.index}:${cat.title}`),
    [
      "01:Frontend Engineering",
      "02:Backend Engineering",
      "03:Mobile Engineering",
      "04:Infrastructure & DevOps",
      "05:Data & AI",
    ]
  );

  assert.deepEqual(
    SERVICES.map((svc) => `${svc.number}:${svc.title}`),
    [
      "01:Web Application Development",
      "02:Mobile Application Development",
      "03:Backend Engineering & API Development",
      "04:Cloud Infrastructure & DevOps",
      "05:Technical Consulting",
    ]
  );

  assert.deepEqual(
    WORK_PROCESS.map((stage) => `${stage.step}:${stage.title}`),
    [
      "01:Discovery",
      "02:Planning",
      "03:Design",
      "04:Development",
      "05:Testing",
      "06:Launch & Support",
    ]
  );

  assert.equal(CONTACT_DETAILS.email, "devdavesolutions@gmail.com");
  assert.equal(CONTACT_DETAILS.phoneDisplay, "+234 81 0770 1730");
  assert.equal(CONTACT_DETAILS.location, "Abuja, Nigeria");
  assert.equal(CONTACT_CHANNELS.length, 3);
});

test("getProjectCategories deduplicates categories and always begins with All", () => {
  const categories = getProjectCategories(ALL_PROJECTS);
  assert.equal(categories[0], "All");
  assert.equal(new Set(categories).size, categories.length);
  assert.ok(categories.includes("Mobile Apps"));
  assert.ok(categories.includes("Web Apps"));
  assert.ok(categories.includes("AI & ML Solutions"));

  assert.deepEqual(getProjectCategories([]), ["All"]);
});

test("filterProjectsByCategory handles All, exact categories, whitespace, and unknown filters", () => {
  assert.equal(filterProjectsByCategory(ALL_PROJECTS, "All").length, ALL_PROJECTS.length);
  assert.equal(filterProjectsByCategory(ALL_PROJECTS, "  all ").length, ALL_PROJECTS.length);
  assert.equal(filterProjectsByCategory(ALL_PROJECTS, "").length, ALL_PROJECTS.length);

  const mobile = filterProjectsByCategory(ALL_PROJECTS, "Mobile Apps");
  assert.equal(mobile.length, 3);
  assert.deepEqual(
    mobile.map((project) => project.slug),
    ["eventafrika", "auto-rentals", "nuri"]
  );

  // Nuri: Website + Google Play + Overview -> Mobile screens
  const nuri = mobile.find((project) => project.slug === "nuri")!;
  assert.equal(nuri.liveUrl, "https://thenuriapp.com/");
  assert.equal(
    nuri.playStoreUrl,
    "https://play.google.com/store/apps/details?id=com.nuri.app&hl=en"
  );
  assert.equal(isPortraitMobileSlide(nuri, "/projects/nuri.png", 0), false);
  assert.equal(isPortraitMobileSlide(nuri, "/projects/nuri_home.png", 1), true);

  // EventAfrika: Unified Web + Mobile showcase (Overview -> 6 mobile screens + Review badge)
  const eventAfrika = mobile.find((project) => project.slug === "eventafrika")!;
  assert.equal(eventAfrika.liveUrl, "https://eventafrika.com/");
  assert.equal(eventAfrika.statusBadge, "App Under Google Play Review");
  assert.equal(eventAfrika.screenshots?.length, 7);
  assert.equal(isPortraitMobileSlide(eventAfrika, "/projects/eventafrika-web.png", 0), false);
  assert.equal(isPortraitMobileSlide(eventAfrika, "/projects/eventafrika-app-home.png", 1), true);
  assert.equal(isPreframedMobileSlide(eventAfrika, "/projects/eventafrika-app-home.png"), true);
  assert.equal(isPreframedMobileSlide(eventAfrika, "/projects/eventafrika-app-signin.png"), false);

  // Auto Rentals: Website + App Store + Google Play + Overview -> 5 mobile screens
  const autoRentals = mobile.find((project) => project.slug === "auto-rentals")!;
  assert.equal(autoRentals.liveUrl, "https://autorentalsng.com/");
  assert.equal(
    autoRentals.appStoreUrl,
    "https://apps.apple.com/ng/app/autorentals-rent-cars-ride/id6833532289"
  );
  assert.equal(
    autoRentals.playStoreUrl,
    "https://play.google.com/store/apps/details?id=com.autorentals.app&pcampaignid=web_share"
  );
  assert.equal(autoRentals.screenshots?.length, 6);
  assert.equal(isPortraitMobileSlide(autoRentals, "/projects/autorentals-web.png", 0), false);
  assert.equal(isPortraitMobileSlide(autoRentals, "/projects/autorentals-app-home.png", 1), true);
  assert.equal(isPreframedMobileSlide(autoRentals, "/projects/autorentals-app-booking.png"), true);

  const unknown = filterProjectsByCategory(ALL_PROJECTS, "Nonexistent Category");
  assert.deepEqual(unknown, []);
});

test("resolveVisibleProjects promotes archive-only categories like Tax & Audit Solutions into the flagship showcase", () => {
  const allView = resolveVisibleProjects(FEATURED_PROJECTS, ARCHIVE_PROJECTS, "All");
  assert.equal(allView.isFiltered, false);
  assert.equal(allView.primary.length, FEATURED_PROJECTS.length);
  assert.equal(allView.archive.length, ARCHIVE_PROJECTS.length);

  // Every advertised category tab must yield at least one primary showcase project
  for (const category of getProjectCategories(ALL_PROJECTS)) {
    if (category === "All") continue;
    const resolved = resolveVisibleProjects(FEATURED_PROJECTS, ARCHIVE_PROJECTS, category);
    assert.equal(resolved.isFiltered, true);
    assert.ok(
      resolved.primary.length > 0,
      `Category "${category}" must render in the primary showcase`
    );
    assert.equal(resolved.archive.length, 0);
  }

  const taxAudit = resolveVisibleProjects(
    FEATURED_PROJECTS,
    ARCHIVE_PROJECTS,
    "Tax & Audit Solutions"
  );
  assert.deepEqual(
    taxAudit.primary.map((project) => project.slug),
    ["mabiz-global"]
  );

  // Surface alternation helper cycles cleanly when filtered
  assert.equal(getShowcaseSurface({ surface: "dark" }, 0, true), "dark");
  assert.equal(getShowcaseSurface({ surface: "dark" }, 1, true), "light");
  assert.equal(getShowcaseSurface({ surface: "dark" }, 2, true), "emerald");
  assert.equal(getShowcaseSurface({ surface: "emerald" }, 0, false), "emerald");
});

test("getProjectSlides returns screenshots when available and falls back to primary image", () => {
  const nuri = FEATURED_PROJECTS.find((project) => project.slug === "nuri");
  assert.ok(nuri);
  assert.equal(getProjectSlides(nuri).length, 5);

  const eventAfrika = FEATURED_PROJECTS.find((project) => project.slug === "eventafrika");
  assert.ok(eventAfrika);
  assert.equal(getProjectSlides(eventAfrika).length, 7);
  assert.equal(getProjectSlides(eventAfrika)[0], "/projects/eventafrika-web.png");

  const oya = FEATURED_PROJECTS.find((project) => project.slug === "oya-riyders");
  assert.ok(oya);
  assert.deepEqual(getProjectSlides(oya), ["/projects/oya_landing.png"]);

  assert.deepEqual(
    getProjectSlides({ image: "/projects/vendrush.png", screenshots: [] }),
    ["/projects/vendrush.png"]
  );
});

test("getDisplayHost formats clean hosts and rejects invalid URLs", () => {
  assert.equal(getDisplayHost("https://www.eventafrika.com/"), "eventafrika.com");
  assert.equal(getDisplayHost("https://thenuriapp.com/"), "thenuriapp.com");
  assert.equal(
    getDisplayHost("https://github.com/DavidBugger/remote-jobs-automator"),
    "github.com/DavidBugger/remote-jobs-automator"
  );
  assert.equal(
    getDisplayHost("https://play.google.com/store/apps/details?id=com.autorentals.app"),
    "play.google.com"
  );
  assert.equal(
    getDisplayHost("https://apps.apple.com/ng/app/autorentals-rent-cars-ride/id6833532289"),
    "apps.apple.com"
  );
  assert.equal(getDisplayHost(undefined), null);
  assert.equal(getDisplayHost(""), null);
  assert.equal(getDisplayHost("#"), null);
  assert.equal(getDisplayHost("javascript:alert(1)"), null);
  assert.equal(getDisplayHost("not-a-url"), null);
});

test("slide index helpers wrap cleanly across normal, boundary, and degenerate counts", () => {
  assert.equal(getNextSlideIndex(0, 5), 1);
  assert.equal(getNextSlideIndex(4, 5), 0);
  assert.equal(getPrevSlideIndex(0, 5), 4);
  assert.equal(getPrevSlideIndex(3, 5), 2);

  // Degenerate / negative edge cases
  assert.equal(getNextSlideIndex(0, 1), 0);
  assert.equal(getPrevSlideIndex(0, 1), 0);
  assert.equal(getNextSlideIndex(2, 0), 0);
  assert.equal(getPrevSlideIndex(-1, 4), 2);
});
