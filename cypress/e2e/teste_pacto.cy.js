describe('Buscar Pacto Soluções no yahoo ', () => {
  it('Deve realizar busca no Yahoo por Pacto Soluções', () => {

    //Acessar site do Yahoo
    cy.visit('https://br.search.yahoo.com/?fr2=p:fprd,mkt:br')

    //Localizar caixa de busca e digitar "Pacto soluções"
    cy.get('#yschsp').type('Pacto soluções')
    cy.screenshot('antes-da-busca')

    //Submeter a busca.
    cy.get('#yschsp').type('{enter}')

    //Validar que a pagina de resultados foi carregada.
    cy.url().should('include', 'p=Pacto+solu%C3%A7%C3%B5es&fr')
    cy.screenshot('pagina-de-resultados')

    //Confirmar que os resultados contem a palavra "Pacto Soluções" 
    cy.get(':nth-child(2) > .mt-8 > .fz-20').should('be.visible') 


  })
})
