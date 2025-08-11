const numberInput = document.getElementById("txtNumber");
const resultContainer = document.getElementById("result");

numberInput.addEventListener('input', (event) => {
    // console.log("El valor del input es", event.target.value);
    const number = event.target.value;
    if(!number){ // Valida que no este vacio
        alert("Ingresa un numero");
        return;
    }else if(number<0){ // Valida que no sea negativo
        alert("Ingresa solo numeros positivos");
        return;
    }
    calculaFactorial(number);
});

function calculaFactorial(n){
    let factorial = 1;
    // Calculo del factorial
    for(let i = 2; i <= n; i++){
        factorial = factorial * i;
    }

    resultContainer.textContent = "El factorial es: " + factorial;
}