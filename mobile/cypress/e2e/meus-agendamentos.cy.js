
import { lista } from '../fixtures/agendamentos.json'

const profissional = lista
const agendamentos = lista.agendamentos

describe('Meus Agendamentos', () => {

  before(() => {

    cy.criarAgendamentosApi(profissional, agendamentos)

  })

  beforeEach(() => {

    cy.viewport('iphone-xr')
    cy.visit('/')

    cy.contains('p', 'Faça login com a sua conta')
      .should('be.visible')

    cy.login(profissional)
    cy.verificaUsuarioLogado(profissional)

  })

  it('Deve exibir os meus agendamentos', () => {

    cy.get('ul li')
      .should('be.visible')
      .and('have.length', agendamentos.length)
      .each(($li, index) => {

        const agendamento = agendamentos[index]
        const resultado = `${agendamento.servico.descricao} no dia ${agendamento.data} às ${agendamento.hora}`

        cy.wrap($li)
          .invoke('text')
          .should('contain', agendamento.cliente.nome)
          .and('contain', resultado)

      })

  })

  it('Deve cancelar um agendamento', () => {

    const agendamento = agendamentos.find(
      x => x.cliente.email === 'peter.parker@dailybugle.com'
    )

    cy.contains('ul li', agendamento.cliente.nome)
      .as('agendamentoItem')

    cy.get('@agendamentoItem')
      .should('be.visible')
      .click()

    cy.contains('span', 'Cancelar agendamento')
      .should('be.visible')
      .click()

    cy.verificarToast('Agendamento cancelado com sucesso!')

    cy.get('@agendamentoItem')
      .should('not.exist')

  })

  it('Deve enviar uma solicitação de lembrete', () => {

    const agendamento = agendamentos.find(
      x => x.cliente.email === 'bruce.banner@avengers.com'
    )

    cy.contains('ul li', agendamento.cliente.nome)
      .as('agendamentoItem')

    cy.get('@agendamentoItem')
      .should('be.visible')
      .click()

    cy.contains('span', 'Enviar lembrete pro e-mail')
      .should('be.visible')
      .click()

    cy.verificarToast('Lembrete enviado com sucesso!')

  })

})
