document.getElementById('formulario').addEventListener('submit', function(event){
  event.preventDefault();
  const titulo = document.getElementById('titulo');
  const paragrafo = document.getElementById('paragrafo');
  const img = document.getElementById('img');
  const tituloI = document.getElementById('tituloI');
  const paragrafoI = document.getElementById('paragrafoI');
  const linkImg = document.getElementById('linkImg');
  const alturaImg = document.getElementById('alturaImg');
  const larguraImg = document.getElementById('larguraImg');

  titulo.textContent = tituloI.value;
  paragrafo.textContent = paragrafoI.value;
  img.src = linkImg.value;
  img.height = alturaImg.value;
  img.width = larguraImg.value;

  
});
document.getElementById('formulario').addEventListener('reset', function(event){
  const titulo = document.getElementById('titulo');
  const paragrafo = document.getElementById('paragrafo');
  const img = document.getElementById('img');
  const alturaImg = document.getElementById('alturaImg');
  const larguraImg = document.getElementById('larguraImg');

  titulo.textContent = '';
  paragrafo.textContent = '';
  img.src = '';
  img.height = '';
  img.width = '';
  

});

