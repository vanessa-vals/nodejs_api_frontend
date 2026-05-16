const resultado = document.querySelector("#resultado")
const btnSave = document.querySelector("#btnSave")
const btnOpenModal = document.querySelector("#btnOpenModal")
const btnAtualizar = document.querySelector("#btnAtualizar")
const btnCancelar = document.querySelector("#btnCancelar")
const modalFormCadastro = document.querySelector("#modalFormCadastro")
const inputName = document.querySelector('input[id="nome"]')
const inputEmail = document.querySelector('input[id="email"]')
const inputTelefone = document.querySelector('input[id="telefone"]')
const inputCIdade = document.querySelector('input[id="cidade"]')
const inputEstado = document.querySelector('input[id="estado"]')



const api = "http://localhost:5600/";
 
const loadData = async () =>{
    //res - response, resposta
    const res = await fetch(api + "clientes");
    const data = await res.json();
    // console.log(data);
    return data;
};
 
    // loadData();
 
    const showData = async () =>{
    const getAllClientes = await loadData();

    const showClientes = getAllClientes
    .map((cliente) => {

        const dataFormatada = new Date(
         cliente.data_cadastro
        ).toLocaleDateString("pt-br");

        return `
            <div class="row">
            <div class="col"><b>${cliente.nome}</b></div>
            <div class="col">${cliente.email}</div>
            <div class="col">${cliente.telefone}</div>
            <div class="col">${cliente.cidade}</div>
            <div class="col">${cliente.estado}</div>
            <div class="col">${dataFormatada}</div>

           
            <div>
              <button>Editar</button>
              <button>Deletar</button>    
             </div>
            </div>
        `;
        }
).join("");
 
resultado.innerHTML = showClientes;
};

btnSave.addEventListener("click", (e) => {
    e.preventDefault();
    
    const clienteData = {
        nome : inputName.value,
        email : inputEmail.value,
        telefone : inputTelefone.value,
        cidade : inputCIdade.value,
        estado : inputEstado.value,
    };
    console.log(clienteData);
});

 btnOpenModal.addEventListener("click",() =>{  
    modalFormCadastro.classList.remove("hide-modal");
    modalFormCadastro.classList.add("show-modal")
 });

 btnCancelar.addEventListener("click",(e) =>{
    e.preventDefault();
    modalFormCadastro.classList.add("hide-modal");
    modalFormCadastro.classList.remove("show-modal")
 });
    showData();


 


