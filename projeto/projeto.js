document.getElementById('formulario').addEventListener('submit', function(event){
  event.preventDefault();
  const nome = document.getElementById('nome');
  const nomeI = document.getElementById('nomeI');
  const email = document.getElementById('email');
  const emailI = document.getElementById('emailI');
  const numero = document.getElementById('numero');
  const numeroI = document.getElementById('numeroI');
  const idade = document.getElementById('idade');
  const idadeI = document.getElementById('idadeI');
  const btnConfirma = document.getElementById('btnConfirma');
  const btnCancela = document.getElementById('btnCancela');
  const pConCan = document.getElementById('pConCan');

  const form3 = document.getElementById('form3');
  const form2 = document.getElementById('form2');

  nomeI.textContent = nome.value;
  emailI.textContent = email.value;
  numeroI.textContent = numero.value;
  idadeI.textContent = idade.value;

  pConCan.textContent = '';

  btnCancela.style.opacity = '1';
  btnCancela.disabled = false;
  btnConfirma.style.opacity = '1';
  btnConfirma.disabled = false;

  form3.style.display = 'block';
  form2.style.display = 'block';


});

function cancelar(){
  const nomeI = document.getElementById('nomeI');
  const emailI = document.getElementById('emailI');
  const numeroI = document.getElementById('numeroI');
  const idadeI = document.getElementById('idadeI');
  const pConCan = document.getElementById('pConCan');
  const btnConfirma = document.getElementById('btnConfirma');
  const btnCancela = document.getElementById('btnCancela');

  const form2 = document.getElementById('form2');

  nomeI.textContent = '';
  emailI.textContent = '';
  idadeI.textContent = '';
  numeroI.textContent = '';

  pConCan.textContent = 'Cadastro cancelado.'

  btnCancela.style.opacity = '0';
  btnCancela.disabled = true;
  btnConfirma.style.opacity = '0';
  btnConfirma.disabled = true;

  form2.style.display = 'none';
}

function confirmar(){
  const nomeI = document.getElementById('nomeI');
  const emailI = document.getElementById('emailI');
  const numeroI = document.getElementById('numeroI');
  const idadeI = document.getElementById('idadeI');
  const pConCan = document.getElementById('pConCan');
  const btnConfirma = document.getElementById('btnConfirma');
  const btnCancela = document.getElementById('btnCancela');

  const form2 = document.getElementById('form2');

  nomeI.textContent = '';
  emailI.textContent = '';
  idadeI.textContent = '';
  numeroI.textContent = '';

  pConCan.textContent = 'Cadastro confirmado.'

  btnCancela.style.opacity = '0';
  btnCancela.disabled = true;
  btnConfirma.style.opacity = '0';
  btnConfirma.disabled = true;

  form2.style.display = 'none';
}
