describe("Clothing E2E", () => {

  it("shows skeleton during loading", () => {

    cy.intercept("GET", "/api/v1/products", {
      delay: 3000,
      body: []
    }).as("products")

    cy.visit("/clothing")

    cy.get("[data-cy=skeleton]", { timeout: 10000 })
      .should("be.visible")

    cy.wait("@products")

    cy.get("[data-cy=skeleton]").should("not.exist")
  })


  it("shows error on server failure", () => {

    cy.intercept("GET", "/api/v1/products", {
      statusCode: 500,
      body: { message: "Server error" }
    })

    cy.visit("/clothing")

    cy.get("[data-cy=error]").should("be.visible")
  })


  it("last category request wins", () => {

    cy.intercept("GET", "/api/v1/products", {
      body: [{ id: "init", category: "shirts" }]
    }).as("initial")

    cy.intercept("GET", "/api/v1/products/category/shirts", {
      delay: 2000,
      body: [{ id: "1", category: "shirts" }]
    }).as("shirts")

    cy.intercept("GET", "/api/v1/products/category/shorts", {
      delay: 100,
      body: [{ id: "2", category: "shorts" }]
    }).as("shorts")

    cy.visit("/clothing")

    cy.wait("@initial")

    cy.contains("COLLECTIONS").trigger("mouseenter")

    cy.get("[data-cy=cat-shirts]").click()
    cy.get("[data-cy=cat-shorts]").click()

    cy.wait("@shorts")

    cy.contains("Jackets KLS").should("exist")

  })




})
