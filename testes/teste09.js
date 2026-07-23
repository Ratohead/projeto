//Visual JS
//alert('Hello, world!');

//prompt() == input()

let nome = prompt('Digite seu nome');
let idade = Number(prompt('Digite sua idade'));

alert(`Olá ${nome}, você tem ${idade} anos`);

if(idade >= 18){
  alert("Você é maior de idade!");
}
else{
  alert("Você é menor de idade!");
}