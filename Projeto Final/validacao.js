// Objeto para rastrear o status de validação de cada campo
const camposValidos = {
    cpf: false,
    nascimento: false,
    telefone: false
};

// -----------------------------------------------------------
// A. Funções de Validação (Passo 5)
// -----------------------------------------------------------

function validarCpf(cpfRaw) {
    const cpf = cpfRaw.replace(/\D/g, ''); 
    
    // Requisito: Verificar se o CPF possui exatamente 11 dígitos
    if (cpf.length !== 11) {
        return { valido: false, mensagem: "O CPF deve conter exatamente 11 dígitos." };
    }
    // Adicional: Evita CPFs sequenciais (Ex: 11111111111), embora a validação robusta fique no backend.
    if (/^(\d)\1{10}$/.test(cpf)) {
        return { valido: false, mensagem: "CPF inválido (sequência repetida)." };
    }

    return { valido: true, mensagem: "" };
}

function validarDataNascimento(dataNascimentoRaw) {
    const hoje = new Date(); 
    const dataNascimento = new Date(dataNascimentoRaw); 
    
    // a) Checa se a data é inválida ou futura
    if (isNaN(dataNascimento) || dataNascimento > hoje) {
        return { valido: false, mensagem: "Data inválida ou futura." };
    }
    
    // b) Validação de Idade Mínima (18 anos para cadastro)
    const dataMinima = new Date();
    dataMinima.setFullYear(hoje.getFullYear() - 18); // Data de 18 anos atrás
    
    if (dataNascimento > dataMinima) {
        return { valido: false, mensagem: "É necessário ter pelo menos 18 anos para se cadastrar." };
    }
    
    return { valido: true, mensagem: "" };
}

function validarTelefone(telefoneRaw) {
    const telefone = telefoneRaw.replace(/\D/g, ''); 
    // Requisito: Validar formato brasileiro (2 dígitos DDD + 8 ou 9 dígitos no número)
    const regexTelefone = /^\d{10,11}$/; 

    if (!regexTelefone.test(telefone)) {
        return { valido: false, mensagem: "Telefone inválido. Formato: DDD + 8/9 dígitos." };
    }
    
    // Validação adicional: Verifica se o DDD é válido (inicia em 11 ou superior)
    const ddd = telefone.substring(0, 2);
    if (ddd < 11) {
         return { valido: false, mensagem: "DDD inválido." };
    }

    return { valido: true, mensagem: "" };
}

// -----------------------------------------------------------
// B. Funções de Interação com a Interface (CSS)
// -----------------------------------------------------------

function atualizarStatusBotao() {
    // Verifica se TODOS os campos estão válidos (true)
    const todosValidos = Object.values(camposValidos).every(status => status === true);
    
    const btn = document.getElementById('btn-submit');
    btn.disabled = !todosValidos; // Habilita se todos forem válidos
}

function handleValidacao(campo, valor) {
    let resultado;
    const inputElement = document.getElementById(campo);
    const erroElement = document.getElementById(`erro-${campo}`);
    
    // 1. Executa a validação específica
    switch (campo) {
        case 'cpf':
            resultado = validarCpf(valor);
            break;
        case 'nascimento':
            resultado = validarDataNascimento(valor);
            break;
        case 'telefone':
            resultado = validarTelefone(valor);
            break;
        default:
            return;
    }
    
    // 2. Aplica o feedback visual (CSS)
    if (resultado.valido) {
        inputElement.classList.remove('input-error');
        inputElement.classList.add('input-success');
        erroElement.textContent = ''; // Limpa a mensagem de erro
        camposValidos[campo] = true;
    } else {
        inputElement.classList.remove('input-success');
        inputElement.classList.add('input-error');
        erroElement.textContent = resultado.mensagem; // Exibe a mensagem de erro
        camposValidos[campo] = false;
    }
    
    // 3. Atualiza o estado do botão
    atualizarStatusBotao();
}