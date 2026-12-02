class PreReg{

  iniciar(fullname, email){

    cy.visit('/')

    cy.get('header nav a[href="pre-cadastro"]')
      .click()

    cy.get('form h2')
      .should('be.visible')
      .and('have.text', 'Seus dados')

    cy.get('input[name="fullname"]')
      .type(fullname)  
    cy.get('input[placeholder="john.doe@rockshaver.com"]')
      .type(email)  
   
    cy.contains('button[type=submit]', 'Continuar')
      .click()  

  }

  verificar(firstname, email){
    
    cy.get('.user-name')
      .should('be.visible')
      .and('have.text','Olá, ' + firstname)


    cy.get('.user-email')
      .should('be.visible')
      .and('have.text', email)

  }

  alerta(fieldname, text){
    cy.contains('label', fieldname)
      .parent()
      .find('.alert-msg')
      .should('be.visible')
      .and('include.text', text)
  }

}

export default new PreReg
