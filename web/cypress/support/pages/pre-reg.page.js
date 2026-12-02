class PreRegPage {


  preencherForm(nome, email) {

    cy.get('form h2')
      .should('be.visible')
      .and('have.text', 'Seus dados')

    cy.get('input[name="fullname"]')
      .type(nome)  
    cy.get('input[placeholder="john.doe@rockshaver.com"]')
      .type(email)  

  }

  enviar(){
      
    cy.contains('button[type=submit]', 'Continuar')
      .click()  

  }



  verificarAlerta(campo, texto){
    cy.contains('label', campo)
      .parent()
      .find('.alert-msg')
      .should('be.visible')
      .and('include.text', texto)
  }

}

export default new PreRegPage()
