function calcula (){

    const valor = document.getElementById("ValorTotal").value;
    const numPessoas = document.getElementById("numeroPessoas").value;

    const resultado = valor / numPessoas;

    document.getElementById("textoResultado").innerText = "Cada um deve pagar: R$" + resultado.toFixed(2);
    
    console.log(resultado);
    
}
