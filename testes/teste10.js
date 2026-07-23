function exibir_msg(){
  alert('Uma mensagem');
}

function transferir(){
  const texto = document.getElementById('texto').value;
  const par = document.getElementById('par');

  par.textContent = texto;

}

function soma(){
  const n1 = Number(document.getElementById('n1').value);
  const n2 = Number(document.getElementById('n2').value);
  const paragrafo = document.getElementById('paragrafo');

  let resultado = n1 + n2;
  
  paragrafo.textContent = resultado;
}