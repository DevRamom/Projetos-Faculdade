// script.js

// Dados XML dos signos (incorporado como string)
const xmlSignosString = `
    <signos>
        <signo nome="Capricórnio" diaInicial="22" mesInicial="1" diaFinal="20" mesFinal="1" elemento="Terra">
            Praticidade, disciplina e responsabilidade.
        </signo>
        <signo nome="Aquário" diaInicial="21" mesInicial="1" diaFinal="18" mesFinal="2" elemento="Ar">
            Originalidade, independência e humanitarismo.
        </signo>
        <signo nome="Peixes" diaInicial="19" mesInicial="2" diaFinal="20" mesFinal="3" elemento="Água">
            Sensibilidade, intuição e empatia.
        </signo>
        <signo nome="Áries" diaInicial="21" mesInicial="3" diaFinal="20" mesFinal="4" elemento="Fogo">
            Iniciativa, coragem e impulsividade.
        </signo>
        <signo nome="Touro" diaInicial="21" mesInicial="4" diaFinal="20" mesFinal="5" elemento="Terra">
            Estabilidade, paciência e sensualidade.
        </signo>
        <signo nome="Gêmeos" diaInicial="21" mesInicial="5" diaFinal="20" mesFinal="6" elemento="Ar">
            Comunicação, versatilidade e curiosidade.
        </signos>
        <signo nome="Câncer" diaInicial="21" mesInicial="6" diaFinal="22" mesFinal="7" elemento="Água">
            Emoção, carinho e proteção familiar.
        </signos>
        <signo nome="Leão" diaInicial="23" mesInicial="7" diaFinal="22" mesFinal="8" elemento="Fogo">
            Liderança, criatividade e autoconfiança.
        </signo>
        <signo nome="Virgem" diaInicial="23" mesInicial="8" diaFinal="22" mesFinal="9" elemento="Terra">
            Organização, análise e atenção aos detalhes.
        </signos>
        <signo nome="Libra" diaInicial="23" mesInicial="9" diaFinal="22" mesFinal="10" elemento="Ar">
            Equilíbrio, justiça e diplomacia.
        </signos>
        <signo nome="Escorpião" diaInicial="23" mesInicial="10" diaFinal="21" mesFinal="11" elemento="Água">
            Intensidade, transformação e mistério.
        </signo>
        <signo nome="Sagitário" diaInicial="22" mesInicial="11" diaFinal="21" mesFinal="12" elemento="Fogo">
            Otimismo, aventura e filosofia.
        </signo>
    </signos>
`;

document.getElementById('formulario-signo').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const dataInput = document.getElementById('dataNascimento').value;
    if (!dataInput) {
        alert('Por favor, insira sua data de nascimento.');
        return;
    }

    const data = new Date(dataInput + 'T00:00:00'); 
    const dia = data.getDate();
    const mes = data.getMonth() + 1; // getMonth() retorna 0-11, então adicionamos 1

    // Processamento do XML
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlSignosString, "text/xml");
    const signos = xmlDoc.getElementsByTagName('signo');
    
    let signoEncontrado = null;

    for (let i = 0; i < signos.length; i++) {
        const signo = signos[i];
        const nome = signo.getAttribute('nome');
        const diaI = parseInt(signo.getAttribute('diaInicial'));
        const mesI = parseInt(signo.getAttribute('mesInicial'));
        const diaF = parseInt(signo.getAttribute('diaFinal'));
        const mesF = parseInt(signo.getAttribute('mesFinal'));
        
        let estaNoPeriodo = false;

        // Lógica para verificar o período do signo
        if (mesI <= mesF) { 
            if ((mes === mesI && dia >= diaI) || (mes === mesF && dia <= diaF) || (mes > mesI && mes < mesF)) {
                estaNoPeriodo = true;
            }
        } else { // Período que atravessa o ano (Dezembro/Janeiro)
            if ((mes === mesI && dia >= diaI) || (mes === mesF && dia <= diaF) || (mes > mesI || mes < mesF)) {
                estaNoPeriodo = true;
            }
        }

        if (estaNoPeriodo) {
            signoEncontrado = {
                nome: nome,
                periodo: `${diaI}/${mesI} a ${diaF}/${mesF}`,
                elemento: signo.getAttribute('elemento'),
                descricao: signo.textContent.trim()
            };
            break;
        }
    }

    // Atualiza o resultado na página
    const resultadoDiv = document.getElementById('resultado-signo');
    
    if (signoEncontrado) {
        document.getElementById('signoNome').textContent = signoEncontrado.nome;
        document.getElementById('signoPeriodo').textContent = signoEncontrado.periodo;
        document.getElementById('signoElemento').textContent = signoEncontrado.elemento;
        document.getElementById('signoDescricao').textContent = signoEncontrado.descricao;
        resultadoDiv.classList.remove('hidden');
    } else {
        resultadoDiv.classList.add('hidden');
        alert("Não foi possível determinar o signo. Verifique a data.");
    }
});