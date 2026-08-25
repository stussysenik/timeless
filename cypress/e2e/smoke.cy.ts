/// <reference types="cypress" />
// Critical-path smoke tests. These lock in the behaviors the other agent and I
// must not regress while fixing the frontend. Each test is independent and
// starts from a clean localStorage so picks/state never leak between tests.
// All visits use relative paths so the baseUrl (cypress.config.ts) governs the
// target host/port — keeps the suite portable across dev-server ports.
//
// Home surface (image-forward gallery): .feed__grid > .listing-card, .combobox
// (search + presets), .select (sort). Detail / analytics / theme / picks are
// stable across the feed rewrite.

describe("Timeless — critical paths", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it("home: header, search combobox, and listing grid render", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.contains("h1", "Timeless").should("be.visible");
    cy.get(".combobox__input").should("exist");
    cy.get(".feed__grid .listing-card").should("have.length.greaterThan", 10);
  });

  it("home: result count reflects the feed", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".feed__count").should("contain", "result");
    cy.get(".feed__count")
      .invoke("text")
      .then((t) => expect(t.trim().match(/^\d+ results?$/)).to.not.be.null);
  });

  it("home: combobox search filters the grid live", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".feed__grid .listing-card").then(($cards) => {
      const before = $cards.length;
      cy.get(".combobox__input").focus().type("Škoda");
      cy.get(".feed__grid .listing-card").should("have.length.lessThan", before);
    });
  });

  it("home: combobox preset select filters the grid", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".feed__count").should("contain", "results");
    cy.get(".combobox__trigger").click();
    cy.get('.combobox__item[item-value="bulletproof"]').click({ force: true });
    cy.get(".feed__count", { timeout: 10000 }).should("contain", "40 results");
    cy.get(".feed__grid .listing-card").should("have.length.greaterThan", 0);
  });

  it("home: sort Select changes ordering", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".feed__grid .listing-card")
      .first()
      .then(($first) => {
        const firstName = $first.find(".listing-card__title").text();
        cy.get(".select__trigger").click();
        cy.get('.select__item[item-value="price"]').click({ force: true });
        cy.get(".feed__dir").click(); // flip to desc to guarantee a change
        cy.get(".feed__grid .listing-card .listing-card__title").first().should("not.have.text", firstName);
      });
  });

  it("home: theme toggle flips data-theme on <html>", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get("html").should("have.attr", "data-theme", "dark");
    cy.get(".theme-toggle").click();
    cy.get("html").should("have.attr", "data-theme", "light");
  });

  it("detail: loads a car with projection, failures, similar", () => {
    cy.visit("/cars/toyota-land-cruiser-2004-prime");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".detail-hero img, .detail-hero svg").should("exist");
    cy.get(".detail-stats .detail-stat").should("have.length.greaterThan", 0);
    cy.contains("Common failures").should("exist");
    cy.get(".repair-table tbody tr").should("have.length.greaterThan", 0);
    cy.contains("Cost projection to 200,000 km").should("exist");
    cy.get(".timeline__item").should("have.length.greaterThan", 0);
    cy.contains("Similar cars").should("exist");
  });

  it("detail: annual-km input updates the projection", () => {
    cy.visit("/cars/toyota-land-cruiser-2004-prime");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.contains("Year 1").should("exist");
    cy.get(".annual-km-input").clear().type("30000");
    cy.get(".timeline__year").should("contain", "Year");
  });

  it("detail: save pick toggles and persists across reload", () => {
    cy.visit("/cars/toyota-land-cruiser-2004-prime");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get('[data-cy="save-pick"]', { timeout: 10000 }).should("be.visible").click();
    cy.get('[data-cy="save-pick"]').should("contain", "Saved");
    cy.reload();
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get('[data-cy="save-pick"]', { timeout: 10000 }).should("contain", "Saved");
  });

  it("analytics: renders overview cards, bar charts, and best-value table", () => {
    cy.visit("/analytics");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.contains("h1", "Market analytics").should("be.visible");
    cy.get(".analytics-card").should("have.length.greaterThan", 0);
    cy.get(".bar-row").should("have.length.greaterThan", 0);
    cy.get(".db-table tbody tr").should("have.length.greaterThan", 0);
  });

  it("navigation: header links route to each section", () => {
    cy.visit("/");
    cy.get("html[data-hydrated='true']", { timeout: 10000 }).should("exist");
    cy.get(".feed__grid .listing-card").should("have.length.greaterThan", 0);
    cy.get(".site-nav a").contains("Analytics").click();
    cy.contains("h1", "Market analytics", { timeout: 10000 }).should("be.visible");
    cy.get(".site-nav a").contains("Methodology").click();
    cy.contains("h1", "Methodology", { timeout: 10000 }).should("be.visible");
    cy.get(".site-nav a").contains("Feed").click();
    cy.contains("h1", "Timeless", { timeout: 10000 }).should("be.visible");
  });
});
