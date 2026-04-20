const btnEntrar = document.querySelector("#botaoEntrar");
const email = document.querySelector('#iLogin');
const senha = document.querySelector('#iSenha');

const ketlyn = [
  {
    usuario: "ketlyn",
    senha: "admin",
    email: "admin@gmail.com",
    admin: true,

    colaboradores: [
      {
        ativo: false,
        email: "ketlyn@hotmail.com",
        endereco: "Av. Jockei Club, 485",
        id: "_cvl98qfhl",
        idade: "23",
        interesses: "",
        nome: "Ketlyn",
        outrasInfo: "",
        sentimentos: "",
        valores: "",
      },
    ],
  },
];
const joana = [
  {
    usuario: "joana",
    senha: "joana123",
    email: "joana@gmail.com",
    admin: false,

    colaboradores: [
      {
        ativo: false,
        email: "joana@hotmail.com",
        endereco: "Av. Jockei Club, 485",
        id: "_cvl98qfhm",
        idade: "22",
        interesses: "",
        nome: "Joana",
        outrasInfo: "",
        sentimentos: "",
        valores: "",
      },
    ],
  },
];

// ao carregar a pagina
function onLoad() {
        if (localStorage.getItem('ketlyn') == null) {
                localStorage.setItem('ketlyn', JSON.stringify(ketlyn));
        }
        if (localStorage.getItem('joana') == null) {
                localStorage.setItem('joana', JSON.stringify(joana));
        }
}


// botão entrar ação
btnEntrar.addEventListener("click", (event) => {
      event.preventDefault();
        entrar(event)

})

// entrar no sistema
function entrar(event) {
   
        if (validarCampos() == true) {
                
                if (validarLoginESenha() == true) {
                        window.alert('Login bem-sucedido!')
                        window.location.href = 'home/home.html';
                }else{
                        window.alert('Email ou senha incorretos.');
                         // impede o envio do formulário
                }



        } else {
                window.alert('Erro ao entrar no sistema.');
                // impede o envio do formulário
        }
}

// validar campos antes de entrar
function validarCampos() {

        let email1 = email.value;
        let senha1 = senha.value;

        if (email1 === '' || senha1 === '') {

                alert('Email e senha não podem estar vazios.');
                return false;
        }

        if (!email1.includes('@') || !email1.endsWith('.com')) {
                alert('Email inválido. Certifique-se de que contém "@" e termina com ".com".');
                return false;
        }

        return true;


}

// validar login e senha 

function validarLoginESenha() {
        let emailValor = email.value;
        let senhaValor = senha.value;

                if(localStorage.length>0){
        for (let i = 0; i < localStorage.length; i++) {
                let usuarios = JSON.parse(localStorage.getItem(localStorage.key(i))); // Obtém o objeto do usuário armazenado no localStorage
                let usuario=usuarios[0];
               
                if (usuario.email == emailValor && usuario.senha == senhaValor) {
                        
                        localStorage.setItem('usuarioLogado', JSON.stringify(usuario.usuario));
                        return true;
                }
        }
        return false;
}

        return false;
}
