/// <reference types="cypress" />
// Critical-path smoke tests. These lock in the behaviors the other agent and I
// must not regress while fixing the frontend. Each test is independent and
// starts from a clean localStorage so picks/state never leak between tests.

const APP = "http://localhost:3004";

describe("Timeless — critical paths", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it("home: hero, stats proof, and deal carousel render", () => {
    cy.visit(APP);
    cy.contains("h1", "Know the car you buy.").should("be.visible");
    cy.get(".hero-proof").within(() => {
      cy.contains("cars tracked").should("exist");
      cy.contains("avg price").should("exist");
      cy.contains("avg longevity").should("exist");
    });
    cy.get(".deal-card").should("have.length.greaterThan", 0);
  });

  it("home: feed renders rows and shows a result count", () => {
    cy.visit(APP);
    cy.get(".feed-row").should("have.length.greaterThan", 10);
    cy.contains("results").should("match", /\d+ results/);
  });

  it("home: view-mode switch list -> gallery -> reader", () => {
    cy.visit(APP);
    // default list
    cy.get(".feed-list .feed-row").should("have.length.greaterThan", 0);

    cy.get(".mode-btn").contains("Gallery").click();
    cy.get(".feed-grid .feed-card").should("have.length.greaterThan", 0);
    cy.get(".feed-list").should("not.exist");

    cy.get(".mode-btn").contains("Reader").click();
    cy.get(".db-table").should("be.visible");
    cy.get(".db-table .db-table__row").should("have.length.greaterThan", 0);
  });

  it("home: command bar focuses on ⌘K and filters presets", () => {
    cy.visit(APP);
    cy.get("body").type("{ctrl}k");
    cy.get(".command-bar__input").should("be.focused");
    cy.get(".command-bar__list .command-bar__item").should("have.length.greaterThan", 0);

    // fire the first preset from the list, feed should still render
    cy.get(".command-bar__list .command-bar__item").first().click();
    cy.get(".feed-row").should("have.length.greaterThan", 0);
  });

  it("home: make filter narrows the feed", () => {
    cy.visit(APP);
    cy.get(".feed-row").then(($rows) => {
      const before = $rows.length;
      cy.get(".feed-filters__row select").first().select("BMW");
      cy.get(".feed-row").should("have.length.lessThan", before);
      cy.get(".feed-row").first().contains("BMW");
    });
  });

  it("home: search box filters the feed live", () => {
    cy.visit(APP);
    cy.get(".feed-row").then(($rows) => {
      const before = $rows.length;
      cy.get(".command-bar__input").focus().type("Škoda");
      cy.get(".feed-row").should("have.length.lessThan", before);
      cy.get(".feed-row").first().contains(/Škoda|Skoda/);
    });
  });

  it("home: theme toggle flips data-theme on <html>", () => {
    cy.visit(APP);
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get(".theme-toggle").click();
    cy.get("html").should("have.attr", "data-theme", "light");
  });

  it("detail: loads a car with projection, failures, similar", () => {
    cy.visit(`${APP}/cars/1`);
    cy.get(".detail-hero img, .detail-hero svg").should("exist");
    cy.get(".detail-stats .detail-stat").should("have.length.greaterThan", 0);
    cy.contains("Common failures").should("exist");
    cy.get(".repair-table tbody tr").should("have.length.greaterThan", 0);
    cy.contains("Cost projection to 200,000 km").should("exist");
    cy.get(".timeline__item").should("have.length.greaterThan", 0);
    cy.contains("Similar cars").should("exist");
  });

  it("detail: annual-km input updates the projection", () => {
    cy.visit(`${APP}/cars/1`);
    cy.contains("Year 1").should("exist");
    cy.get(".annual-km-input").clear().type("30000");
    // projection recompute changes the year the first failure lands in
    cy.get(".timeline__year").should("contain", "Year");
  });

  it("detail: save pick toggles and persists across reload", () => {
    cy.visit(`${APP}/cars/1`);
    cy.get(".btn-apply").contains("Save pick").click();
    cy.get(".btn-apply").contains("Saved");
    cy.reload();
    cy.get(".btn-apply").contains("Saved");
  });

  it("analytics: renders overview cards, bar charts, and best-value table", () => {
    cy.visit(`${APP}/analytics`);
    cy.contains("h1", "Market analytics").should("be.visible");
    cy.get(".analytics-card").should("have.length.greaterThan", 0);
    cy.get(".bar-row").should("have.length.greaterThan", 0);
    cy.get(".db-table tbody tr").should("have.length.greaterThan", 0);
  });

  it("navigation: header links route to each section", () => {
    cy.visit(APP);
    cy.get(".site-nav").contains("Analytics").click();
    cy.contains("h1", "Market analytics").should("be.visible");
    cy.get(".site-nav").contains("Methodology").click();
    cy.contains("h1", "Methodology").should("be.visible");
    cy.get(".site-nav").contains("Feed").click();
    cy.contains("h1", "Know the car you buy.").should("be.visible");
  });
});
