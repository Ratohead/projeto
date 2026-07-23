function colocarImagem(){
  const imagem = document.getElementById('imagem');
  const link = document.getElementById('link').value;
  const paragrafo = document.getElementById('paragrafo');
  const titulo = document.getElementById('titulo').value;

  imagem.src = link;
  paragrafo.textContent = titulo;
}

function mudarTamanho(){
  const imagem = document.getElementById('imagem');
  const altura = document.getElementById('altura').value;
  const largura = document.getElementById('largura').value;

  imagem.height = altura;
  imagem.width = largura;


}
