// Função para enviar dados ao backend
async function enviarDados(url, dados) {
  const resposta = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados)
  });
  const resultado = await resposta.json();
  console.log(resultado);
  alert("Cadastro realizado com sucesso!");
  listarDados(); // Atualiza listas após cadastro
}

// Função para buscar dados do backend
async function buscarDados(url) {
  const resposta = await fetch(url);
  return await resposta.json();
}

// Função para listar usuários, carros e serviços
async function listarDados() {
  const usuarios = await buscarDados("http://localhost:3000/usuarios");
  const carros = await buscarDados("http://localhost:3000/carros");
  const servicos = await buscarDados("http://localhost:3000/servicos");

  document.getElementById("listaUsuarios").innerHTML =
    usuarios.map(u => `<li>${u.id} - ${u.nome} (${u.email})</li>`).join("");

  document.getElementById("listaCarros").innerHTML =
    carros.map(c => `<li>${c.id} - ${c.modelo} (${c.ano}) - Placa: ${c.placa}</li>`).join("");

  document.getElementById("listaServicos").innerHTML =
    servicos.map(s => `<li>${s.id} - ${s.descricao} - R$${s.preco} (Carro ID: ${s.carro_id})</li>`).join("");
}

// Mostrar campo "Outro" quando selecionado
document.getElementById("modeloSelect").addEventListener("change", e => {
  const outroCampo = document.getElementById("modeloOutro");
  if (e.target.value === "Outro") {
    outroCampo.style.display = "block";
    outroCampo.required = true;
  } else {
    outroCampo.style.display = "none";
    outroCampo.required = false;
  }
});

// Cadastro de Usuário
document.getElementById("formUsuario").addEventListener("submit", e => {
  e.preventDefault();
  const dados = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    senha: document.getElementById("senha").value
  };
  enviarDados("http://localhost:3000/usuarios", dados);
});

// Cadastro de Carro
document.getElementById("formCarro").addEventListener("submit", e => {
  e.preventDefault();
  const modeloSelect = document.getElementById("modeloSelect").value;
  const modeloOutro = document.getElementById("modeloOutro").value;

  const dados = {
    modelo: modeloSelect === "Outro" ? modeloOutro : modeloSelect,
    ano: document.getElementById("ano").value,
    placa: document.getElementById("placa").value,
    usuario_id: document.getElementById("usuario_id").value
  };

  enviarDados("http://localhost:3000/carros", dados);
});

// Cadastro de Serviço
document.getElementById("formServico").addEventListener("submit", e => {
  e.preventDefault();
  const dados = {
    descricao: document.getElementById("descricao").value,
    preco: document.getElementById("preco").value,
    carro_id: document.getElementById("carro_id").value
  };
  enviarDados("http://localhost:3000/servicos", dados);
});

// Carregar listas ao abrir a página
listarDados();