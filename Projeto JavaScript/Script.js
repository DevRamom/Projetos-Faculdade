document.getElementById('emailForm').addEventListener('submit', function(event) {
    // 1. Previne o comportamento padrão de submissão do formulário
    event.preventDefault();

    // 2. Obtém os elementos HTML
    const emailInput = document.getElementById('email');
    const mensagemElement = document.getElementById('mensagem');
    const email = emailInput.value.trim();

    // 3. Expressão Regular (Regex) para validação básica de e-mail
    // Esta regex verifica a presença de: 
    // - Caracteres de texto/números no início (nome do usuário)
    // - O símbolo '@'
    // - Caracteres de texto/números para o domínio
    // - Um ponto '.'
    // - 2 a 4 caracteres para a extensão (ex: com, net, org, br)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,4}$/;

    // 4. Lógica de Validação
    if (email === "") {
        // Campo vazio
        mensagemElement.textContent = "O campo de e-mail não pode estar vazio. Por favor, preencha o campo.";
        mensagemElement.style.backgroundColor = '#ffdddd'; // Fundo vermelho claro
        mensagemElement.style.color = '#a00000'; // Texto vermelho escuro
    } else if (emailRegex.test(email)) {
        // E-mail Válido
        mensagemElement.textContent = `O e-mail "${email}" é VÁLIDO! Pode ser enviado.`;
        mensagemElement.style.backgroundColor = '#ddffdd'; // Fundo verde claro
        mensagemElement.style.color = '#006600'; // Texto verde escuro
    } else {
        // E-mail Inválido
        mensagemElement.textContent = `O e-mail "${email}" é INVÁLIDO. Um e-mail deve ter o formato correto: [nome]@[domínio].[extensão]. Exemplo: colega@empresa.com.br`;
        mensagemElement.style.backgroundColor = '#ffdddd'; // Fundo vermelho claro
        mensagemElement.style.color = '#a00000'; // Texto vermelho escuro
    }

    // 5. Exibe a mensagem
    mensagemElement.style.display = 'block';
});