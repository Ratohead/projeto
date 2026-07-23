function mudarCor(){
  const texto = document.getElementById('texto');
  const cor = document.getElementById('cor').value;

  texto.style.backgroundColor = cor;
}

function mudarTamanho(){
  const tamanho = document.getElementById('tamanho').value;
  const imagem = document.getElementById('imagem');

  imagem.width = tamanho;


}