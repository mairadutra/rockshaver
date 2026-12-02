describe('POST /agendamentos/:id/lembrete', () => {
   let token
  

  beforeEach(() =>{
 
      //Para o cancelamento, precisa-se estar autenticado como funcionário
  cy.login('1005', 'pwd123').then((tokenRecebido) => {
      token = tokenRecebido
    })

  }) 

  context('Quando eu tenho um agendamento', () =>{
   
    const agendamento = {
    nomeCliente: 'Miguel Dias',
    emailCliente: 'dias@gmail.com',
    data:'10/01/2025',
    hora: '10:00',
    matricula: '1005',
    codigoServico: 2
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

   it('Deve enviar um lembrete por e-mail', () =>{
      
     cy.postLembrete(agendamentoId, token).should((response) =>{
         expect(response.status).to.eql(200)
         expect(response.body.message).to.eq('Lembrete enviado com sucesso')
          
      })
      
      cy.findOne(
        {agendamentoId: new Types.ObjectId(agendamentoId)},
        {collection: 'lembrestes'}
      ).then((result) =>{
         expect(result.conteudoHtml).to.include(agendamento.nomeCliente)
      })
   })

    
  it('Devo retonar 404 quando o agendamento não existe', () =>{
       const idInexistente = '507f1f77bcf86cd799439011'

      cy.postLembrete(idInexistente, token).should((response) => {
        expect(response.status).to.eql(404)
       
      })

   }) 


  })
  
})
