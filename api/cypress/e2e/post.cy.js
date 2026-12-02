describe('POST /api/agendamentos', () => {

  it('Deve criar um novo agendamento', () => {

    const body = {
      "emailCliente": "fernando@yahoo.com.br",
      "nomeCliente": "Feranando Papito",
      "data": "20/12/2024",
      "hora": "14:00",
      "matricula": "1001",
      "codigoServico": "1"
    }

    cy.deleteMany(
      { matricula: body.matricula },
      { collection: 'agendamentos' }

    )

    // sem usar o plugin cypress-plugin-api
    /*   cy.request({
        method: 'POST',
        url: '/api/agendamentos',
        headers:{
           'Authorization': 'Bearer 3a8a9b8fae87baf503e7c5fe5b97fd72'
        },
        body: body    
      }).should((response) => {
        expect(response.status).to.eq(201)
      }) */

    //usando o plugin cypress-plugin-api
    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(201)
      expect(response.body.message).to.eq('Agendamento criado com sucesso')
      expect(response.body.agendamentoId).to.match(/^[a-fA-F0-9]{24}$/)
    })
  })

  it('Deve retornar erro quando o agendamento já existe', () => {

    const body = {
      "emailCliente": "fernando@yahoo.com",
      "nomeCliente": "Papito Feranando",
      "data": "20/12/2024",
      "hora": "10:00",
      "matricula": "1002",
      "codigoServico": "1"
    }

    cy.deleteMany(
      { matricula: body.matricula },
      { collection: 'agendamentos' }

    )

    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(201)
    })


    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(409)
      expect(response.body.message).to.eq('Já existe um agendamento para esta data e hora. Por favor, escolha outro horário.')

    })
  })

  it('Deve retornar erro quando o e-mail é inválido', () => {


    const body = {
      "emailCliente": "fernando&yahoo.com",
      "nomeCliente": "Papito Feranando",
      "data": "20/12/2024",
      "hora": "10:00",
      "matricula": "1002",
      "codigoServico": "1"
    }

    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(400)
      expect(response.body.error).to.eq('O campo emailCliente deve conter um email válido.')

    })
  })

  it('Deve retornar erro quando o funcionário não existe', () => {

    const body = {
      "emailCliente": "fernando@yahoo.com",
      "nomeCliente": "Papito Feranando",
      "data": "20/12/2024",
      "hora": "10:00",
      "matricula": "9999",
      "codigoServico": "1"
    }

    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(404)
      expect(response.body.error).to.eq('Funcionário não encontrado.')

    })
  })

  it('Deve retornar erro quando o serviço não existe', () => {

    const body = {
      "emailCliente": "fernando@yahoo.com",
      "nomeCliente": "Papito Feranando",
      "data": "20/12/2024",
      "hora": "10:00",
      "matricula": "1002",
      "codigoServico": "999"
    }

    cy.postAgendamento(body).should((response) => {
      expect(response.status).to.eq(404)
      expect(response.body.error).to.eq('Serviço não encontrado para o código fornecido.')

    })
  })


  context('Campos Obrigatórios', () => {

    const camposObrigatorios = [
      { campo: 'emailCliente', mensagem: 'O campo emailCliente é obrigatório.' },
      { campo: 'nomeCliente', mensagem: 'O campo nomeCliente é obrigatório.' },
      { campo: 'data', mensagem: 'O campo data é obrigatório.' },
      { campo: 'hora', mensagem: 'O campo hora é obrigatório.' },
      { campo: 'matricula', mensagem: 'O campo matricula é obrigatório.' },
      { campo: 'codigoServico', mensagem: 'O campo codigoServico é obrigatório.' }

    ]

    camposObrigatorios.forEach((x) => {
      it(`Deve retornar erro quando o ${x.campo} é obrigatório`, () => {

        const body = {
          "emailCliente": "papito@hotmail.com",
          "nomeCliente": "Papito Feranando",
          "data": "20/12/2024",
          "hora": "10:00",
          "matricula": "1002",
          "codigoServico": "9"
        }

        delete body[x.campo]

        cy.postAgendamento(body).should((response) => {
          expect(response.status).to.eq(400)
          expect(response.body.error).to.eq(x.mensagem)

        })
      })

    })
  })


})
