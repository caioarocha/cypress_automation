import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
const pages = require('../pages/Pages.model')

Given('que o usuario esta na pagina de Login', () => {
    cy.visit('/login')
})

When('preenche as informações com os dados validados', () => {
    pages.login.preencherLogin()
})

Then('o usuario será redirecionado para a pagina inicial do site', () => {
    pages.login.validarLogin()
})