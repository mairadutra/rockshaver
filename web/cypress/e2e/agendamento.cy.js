import calendario from '../fixtures/calendario.json'

describe('Agendamento', () => {

  beforeEach(function() {
    cy.fixture('agendamentos').then((agendamentos) => {
      this.agendamentos = agendamentos
    })
    
    cy.intercept('GET', '**/api/calendario', {
      statusCode: 200,
      body: calendario
    }).as('getCalendario')



  })

  it('Deve fazer um novo agendamento', function() {

    const agendamento = this.agendamentos.sucesso

    cy.deleteMany(
      {emailCliente: agendamento.usuario.email},
      {collection: 'agendamentos'})
      .then(result => {
        cy.log(result)
      })


    cy.iniciarPreCadastro(agendamento.usuario)
    cy.verificarPreCadastro(agendamento.usuario)

    cy.iniciarAgendamento()
    cy.escolherProfissional(agendamento.profissional.nome)
    cy.selecionarServico(agendamento.servico.descricao)
    cy.escolherODiaDoAgendamento(agendamento.dia)
    cy.escolherOHorarioDoAgendamento(agendamento.hora)
    cy.finalizaAgendamento()

    // Desfecho
    cy.get('h3')
      .should('be.visible')
      .and('have.text', 'Tudo certo por aqui! Seu horário está confirmado.')

  })

  it('Deve mostrar o slot de agendamento ocupado', function() {

    const agendamento = this.agendamentos.duplicado

    cy.deleteMany(
      {emailCliente: agendamento.usuario.email},
      {collection: 'agendamentos'})
      .then(result => {
        cy.log(result)
      })

    cy.agendamentoApi(agendamento)


    cy.iniciarPreCadastro(agendamento.usuario)
    cy.verificarPreCadastro(agendamento.usuario)

    cy.iniciarAgendamento()
    cy.escolherProfissional(agendamento.profissional.nome)
    cy.selecionarServico(agendamento.servico.descricao)
    cy.escolherODiaDoAgendamento(agendamento.dia)

    cy.get(`[slot="${agendamento.hora} - ocupado"]`)
      .should('be.visible')
      .find('svg')
      .should('be.visible')
      .and('have.css', 'color', 'rgb(255, 255, 255)')

  })


  it('Deve retonar uma notificação no sumário em caso de conflito de disponibilidade', function() {

    const agendamento = this.agendamentos.conflito

    cy.deleteMany(
      {emailCliente: agendamento.usuario.email},
      {collection: 'agendamentos'})
      .then(result => {
        cy.log(result)
      })
   



    //usando dados ja inseridos no local storage:
    cy.preCadastroLS(agendamento.usuario)

    cy.iniciarAgendamento()
    cy.escolherProfissional(agendamento.profissional.nome)
    cy.selecionarServico(agendamento.servico.descricao)
    cy.escolherODiaDoAgendamento(agendamento.dia)
    cy.escolherOHorarioDoAgendamento(agendamento.hora)
    
    cy.agendamentoApi(agendamento)
    cy.finalizaAgendamento();

    cy.get('.alert-error')
      .should('be.visible')
      .and('have.text', 'Já existe um agendamento para esta data e hora. Por favor, escolha outro horário.')

    

  })
  

})
