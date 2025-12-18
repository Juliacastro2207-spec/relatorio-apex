function gerarRelatorio(){
    const nome= document.getElementById("nome").value;
    const idade= document.getElementById("idade").value;
    const vidas= document.getElementById("vidas").value;
    const plano= document.getElementById("plano").value;
    const telefone= document.getElementById("telefone").value;
    const email= document.getElementById("email").value;
    const observacao= document.getElementById("observacao").value;

    
const relatorioFinal = `RELATÓRIO\n\nNome: ${nome}\nIdade: ${idade}\nVidas: ${vidas}\nPlano: ${plano}\nTelefone: ${telefone}\nEmail: ${email}\nObservação: ${observacao}`;

document.getElementById('relatorio').value =relatorioFinal
}
function copiarRelatorio() {
    const relatorio = document.getElementById("relatorio");
    relatorio.select();
    document.execCommand('copy');
    alert("Relatório copiado para a área de transferência!");
}
