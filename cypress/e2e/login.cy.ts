/// <reference types="cypress" />

describe("Login Flow", () => {

  it("logs user in successfully", () => {

    cy.intercept("POST", "/api/v1/users/login", {
      statusCode: 200,
      body: {
        id: "u1",
        email: "test@mail.com",
        likedProductIds: [],
        purchasedProducts: []
      }
    }).as("loginRequest")

    cy.visit("/login")

    cy.get("[data-cy=email]").type("test@mail.com")
    cy.get("[data-cy=password]").type("123456")

    cy.get("[data-cy=login-btn]").click()

    cy.wait("@loginRequest")

    cy.url().should("not.include", "/login")
    cy.window().then(win => {
      const user = JSON.parse(win.localStorage.getItem("user"))
      expect(user.email).to.eq("test@mail.com")
    })


  })


  it("shows error on invalid credentials", () => {

    cy.intercept("POST", "/api/v1/users/login", {
      statusCode: 401,
      body: { message: "Invalid credentials" }
    }).as("loginFail")

    cy.visit("/login")

    cy.get("[data-cy=email]").type("wrong@mail.com")
    cy.get("[data-cy=password]").type("wrongpass")

    cy.get("[data-cy=login-btn]").click()

    cy.wait("@loginFail")

    cy.get("[data-cy=login-error]").should("be.visible")
    cy.url().should("include", "/login")
  })


  it("logs out user", () => {

    cy.window().then(win => {
      win.localStorage.setItem("user", JSON.stringify({
        email: "test@mail.com"
      }))
    })

    cy.visit("/profile")

    cy.get("[data-cy=logout-btn]").click()


    cy.url().should("include", "/login")
  })


  it("shows loading state during login", () => {

    cy.intercept("POST", "/api/v1/users/login", {
      delay: 3000,
      statusCode: 200,
      body: {
        id: "u1",
        email: "slow@mail.com"
      }
    }).as("slowLogin")

    cy.visit("/login")

    cy.get("[data-cy=email]").type("slow@mail.com")
    cy.get("[data-cy=password]").type("123")

    cy.get("[data-cy=login-btn]").click()

    cy.get("[data-cy=login-loading]").should("be.visible")

    cy.wait("@slowLogin")

    cy.get("[data-cy=login-loading]").should("not.exist")
  })


})
