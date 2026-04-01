let peso = Number(prompt("Digite seu peso (kg): "));
let altura = Number(prompt("Digite sua altura (m): "));
///////////////////////////////////////////////////////
let imc = peso / (altura * altura);
alert("seu IMC é: " + imc.toFixed(2));
if (imc < 18.5) {
    alert("Ta só a capa do Batman");
} else if (imc >= 18.5 && imc <= 24.9) {
    alert("Ta crazy");
} else if (imc >= 25 && imc <= 29.9) {
    alert("Ta gordinho chefe");
} else {
    alert("Rolha de poço");
}