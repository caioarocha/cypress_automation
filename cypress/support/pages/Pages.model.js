const Login = require('../pages/Login.page')

class Pages {

    constructor(){
        this.login = new Login()
    }
}

module.exports = new Pages()