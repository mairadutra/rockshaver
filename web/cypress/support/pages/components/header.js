class Header {
  
  vaParaPreReg(){
    
   cy.get('header nav a[href="pre-cadastro"]')
      .click()
  }
  
  verificarSeEstaNaPreReg(firstname, email){
    
    cy.get('.user-name')
      .should('be.visible')
      .and('have.text','Olá, ' + firstname)


    cy.get('.user-email')
      .should('be.visible')
      .and('have.text', email)
  }


}
export default new Header
