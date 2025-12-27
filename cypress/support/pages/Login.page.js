import ElementsLogin from "../../support/elements/login.elements.json"

class Login {
    preencherLogin(){        
        fillValidLogin()
    }

    validarLogin(){
        cy.get('.account').should('exist') 
    }
}

function fillValidLogin(){
    const query = 'SELECT email, password FROM usuarios ORDER BY id DESC LIMIT 100';

    cy.task('queryDb', query).then((resultado) => {            
        
        console.log('Retorno do Banco:', resultado); 

        if (resultado && resultado.length >= 0) {
            const randomIndex = Math.floor(Math.random() * resultado.length);
            const user = resultado[randomIndex]; 

            cy.log(`Logando com o usuário: ${user.email}`);

            cy.get(ElementsLogin["input-email"]).type(user.email);
            cy.get(ElementsLogin["input-password"]).type(user.password); 
            cy.get(ElementsLogin["button-logIn"]).click();
        } else {
            throw new Error("A query não retornou nenhum usuário ou ocorreu um erro na conexão.");
        }
    });
}
module.exports = Login;