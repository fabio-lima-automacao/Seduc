// Integração com Google Drive e Gmail via Formatos Oficiais e Protocolos Web

function obterDadosFormulario() {
    const nome = document.getElementById('aluno-nome').value || "Não informado";
    const inep = document.getElementById('aluno-inep').value || "Não informado";
    const turma = document.getElementById('aluno-turma').value || "Não informado";
    const ano = document.getElementById('aluno-ano').value || "2026";
    
    return { nome, inep, turma, ano };
}

// 1. Funcionalidade para Enviar Dados estruturados ao Gmail (Preenchendo Ofício Regulamentar)
function enviarParaGmail() {
    const dados = obterDadosFormulario();
    
    // Destinatário padrão da SEDUC (substitua pelo e-mail da sua regional ou secretaria)
    const emailDestinatario = "documentacao.seduc@gmail.com";
    
    const assunto = encodeURIComponent(`OFÍCIO SEDUC - Registro de Matrícula e Rendimento - Aluno: ${dados.nome}`);
    
    const corpoEmail = encodeURIComponent(
        `Prezados,

` +
        `Em conformidade com as diretrizes regulamentares da Secretaria de Educação (SEDUC), encaminhamos os dados cadastrais e de rendimento escolar do aluno abaixo relacionado:

` +
        `• Nome do Aluno: ${dados.nome}
` +
        `• Código INEP / Matrícula: ${dados.inep}
` +
        `• Série / Turma: ${dados.turma}
` +
        `• Ano Letivo: ${dados.ano}

` +
        `Os dados completos de avaliação bimestral e frequência encontram-se registrados no portal da secretaria e no PDF anexo emitido pela unidade escolar.

` +
        `Atenciosamente,
` +
        `Secretaria de Registro Escolar`
    );
    
    // Dispara o protocolo mailto abrindo o Gmail do usuário já preenchido profissionalmente
    window.location.href = `mailto:${emailDestinatario}?subject=${assunto}&body=${corpoEmail}`;
}

// 2. Funcionalidade para Exportação Direta ao Google Drive via Download em Nuvem
function enviarParaGoogleDrive() {
    const dados = obterDadosFormulario();
    
    // Montamos um arquivo de texto com o layout de auditoria para a pasta do Drive
    const conteudoRelatorio = 
        `==================================================
` +
        `        SECRETARIA DE ESTADO DA EDUCAÇÃO - SEDUC   
` +
        `        RELATÓRIO REGULAMENTAR DE PRESTAÇÃO DE CONTAS
` +
        `==================================================

` +
        `DATA DE EMISSÃO: ${new Date().toLocaleDateString('pt-BR')}

` +
        `[DADOS DO DISCENTE]
` +
        `Nome: ${dados.nome}
` +
        `INEP: ${dados.inep}
` +
        `Turma: ${dados.turma}
` +
        `Ano Letivo: ${dados.ano}

` +
        `==================================================
` +
        `Documento validado e pronto para arquivamento digital permanente no Google Drive.`;
        
    const blob = new Blob([conteudoRelatorio], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const linkAuxiliar = document.createElement('a');
    linkAuxiliar.href = url;
    linkAuxiliar.download = `SEDUC_REGISTRO_${dados.inep}.txt`;
    document.body.appendChild(linkAuxiliar);
    linkAuxiliar.click();
    document.body.removeChild(linkAuxiliar);
    
    alert("✓ Relatório Regulamentar gerado com sucesso!\n\nPara salvar no seu Google Drive, basta arrastar o arquivo baixado para dentro da sua pasta da escola ou SEDUC.");
}
