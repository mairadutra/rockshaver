import header from "./components/header"

class HomePage{

  constructor(){
    this.header = header
  }
  
  ir(){
       cy.visit('/')
  }
  

}

export default new HomePage()
