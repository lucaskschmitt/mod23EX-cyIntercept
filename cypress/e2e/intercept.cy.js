/// <reference types="cypress" />

const { email, senha } = require('../fixtures/data.json')
const { homePage } = require("../support/pages/home.page.js");

describe('Teste de interceptação', () => {

  beforeEach(() => {
    cy.login(email, senha)
  })

  it('deve adicionar itens ao carrinho', () => {
    cy.intercept('GET', '**/public/getCart?userId=67f55de836e994dfd8baa11a', { fixture: 'cart.json' }).as('getCart')
    homePage.openSearchProduct()
    cy.get('[data-testid="searchInput"]').type('Tênis')
    cy.get('[style="padding: 8px;"] > :nth-child(1) > .r-18u37iz > :nth-child(1) > [data-testid="productDetails"]').click()
    cy.get('[data-testid="addToCart"]').click()
    })

  it('deve remover itens do carrinho', () => {
    cy.intercept('GET', '**/public/getCart?userId=67f55de836e994dfd8baa11a', { fixture: 'cart.json' }).as('getCart')
    homePage.openSearchProduct()
    cy.get('[data-testid="searchInput"]').type('Bag')
    cy.get('[style="padding: 8px;"] > :nth-child(1) > .r-18u37iz > :nth-child(1) > [data-testid="productDetails"]').click()
    cy.get('[data-testid="addToCart"]').click()
    cy.get('[data-testid="remove"]').click()
    
    })
})