Teste Cypress: Busca por "Pacto Soluções" no Yahoo

Este teste automatizado usa Cypress para acessar o Yahoo Brasil, pesquisar por “Pacto Soluções” e validar se a página de resultados foi carregada corretamente.

📋 Pré-requisitos

Node.js 18+

Cypress instalado no projeto:

npm install cypress --save-dev

▶️ Como executar
Abrir interface interativa do Cypress
npx cypress open


Selecione o arquivo de teste na interface e execute no navegador desejado.

Rodar no modo headless (sem abrir janela)
npx cypress run --spec "cypress/e2e/busca_pacto_yahoo.cy.js"

🛠 O que o teste faz

Acessa a página inicial de busca do Yahoo Brasil.

Digita "Pacto soluções" no campo de pesquisa (#yschsp).

Captura screenshot antes de enviar a busca.

Pressiona Enter para submeter a busca.

Valida que a URL contém o parâmetro de busca esperado.

Captura screenshot da página de resultados.

Verifica que um elemento de resultado específico está visível.

📂 Arquivo

busca_pacto_yahoo.cy.js → script Cypress com o teste automatizado.
