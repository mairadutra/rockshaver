describe('DELETE /agendamentos/:id', () => {
   let token
  

  beforeEach(() =>{
 
      //Para o cancelamento, precisa-se estar autenticado como funcionário
  cy.login('1004', 'pwd123').then((tokenRecebido) => {
      token = tokenRecebido
    })

  }) 

  context('Quando eu tenho um agendamento', () =>{
   
    const agendamento = {
    nomeCliente: 'Daphne Blake',
    emailCliente: 'daphne@gmail.com',
    data:'10/01/2025',
    hora: '10:00',
    matricula: '1004',
    codigoServico: 4
  }
  
  let agendamentoId
  

  before(() =>{
    
  cy.deleteMany(
    {matricula: agendamento.matricula},
    {collection: 'agendamentos'}
  ).then((result) =>{
    cy.log(result)
  })
    
  //Quem faz o angendamento é o cliente
  cy.postAgendamento(agendamento)
       .should((response) =>{
         expect(response.status).to.eql(201)
         agendamentoId = response.body.agendamentoId
       })

  })

   it('Devo poder remover pelo id', () =>{
      

      cy.deleteAgendamento(agendamentoId, token).should((response) => {
        expect(response.status).to.eql(200)
        expect(response.body.message).to.eq('Agendamento cancelado com sucesso')
      })

   })

    
   it('Devo retonar 404 quando o agendamento não existe', () =>{
       const idInexistente = '507f1f77bcf86cd799439011'


      cy.deleteAgendamento(idInexistente, token).should((response) => {
        expect(response.status).to.eql(404)
        expect(response.body.error).to.eq('Agendamento não encontrado')
      })

   })


  })
  
})
