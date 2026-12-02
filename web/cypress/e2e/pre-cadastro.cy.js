import preRegPage from '../support/pages/pre-reg.page'
import paginaInicial from '../support/pages/home.page'
import prereg from '../support/pages/actions/prereg'


describe('Pre Cadastro', () => {

    const usuario = {
      nome: 'Fernando Papito',
      email: 'papito@gmail.com',
     
    }

  it('Deve realizar o pré-cadastro do cliente', () => {


    
    paginaInicial.ir()
    paginaInicial.header.vaParaPreReg()
    preRegPage.preencherForm(usuario.nome, usuario.email)
    preRegPage.enviar()

    paginaInicial.header.verificarSeEstaNaPreReg('Fernando', 'papito@gmail.com')
  
    
  })

  it('Campos Obrigatórios', () =>{
    paginaInicial.ir()
    paginaInicial.header.vaParaPreReg()
    //preRegPage.fillForm('Fernando Papito','fernando@msn.com')
    preRegPage.enviar()

    preRegPage.verificarAlerta('Nome Completo', 'O campo nome é obrigatório.')
    preRegPage.verificarAlerta('E-mail', 'O campo e-mail é obrigatório.')
    
/*     cy.get('.alert-msg')
      .should('be.visible')
      .and('include.text', 'O campo nome é obrigatório.')
      .and('include.text', 'O campo e-mail é obrigatório.') */

      //label[text()="Nome Completo"]/..//div[contains(@class, "alert-msg")]
/*     cy.contains('label', 'Nome Completo')
      .parent()
      .find('.alert-msg')
      .should('be.visible')
      .and('include.text', 'O campo nome é obrigatório.') */

  })


    it('Não deve fazer o pré-cadastro apenas com o primeiro nome', () =>{
    
    paginaInicial.ir()
    paginaInicial.header.vaParaPreReg()
    preRegPage.preencherForm('Fernando','fernando@msn.com')
    preRegPage.enviar()
    preRegPage.verificarAlerta('Nome Completo', 'Informe seu nome completo.')

  })



    it('Não deve fazer o pré-cadastro com e-mail Incorreto', () =>{
    paginaInicial.ir()
    paginaInicial.header.vaParaPreReg()
    preRegPage.preencherForm('Fernando Papito','fernando.msn.com')
    preRegPage.enviar() 
    
    preRegPage.verificarAlerta('E-mail', 'O e-mail inserido é inválido.')

  })

  
    it('Não deve fazer o pré-cadastro com e-mail Incorreto - usando action feature', () =>{
    prereg.iniciar('Fernando Papito', 'papito.gmail.com')
    prereg.alerta('E-mail', 'O e-mail inserido é inválido.')

  })

  
  it('Deve realizar o pré-cadastro do cliente - usando custom commands', () => {
    
    cy.iniciarPreCadastro(usuario)
    cy.verificarPreCadastro(usuario)
    
  })
  it('Deve realizar o pré-cadastro do cliente - usando action feature', () => {
    
    prereg.iniciar('Fernando Papito', 'papito@gmail.com')
    prereg.verificar('Fernando', 'papito@gmail.com')
    
  })


  
})
