// Abre la categoría correspondiente al navegar desde el menú.
function abrirCategoria(){const id=location.hash.slice(1);const categoria=document.getElementById(id);if(categoria instanceof HTMLDetailsElement)categoria.open=true;}
window.addEventListener('hashchange',abrirCategoria);
document.querySelectorAll('.menu a').forEach(enlace=>enlace.addEventListener('click',()=>{const destino=document.getElementById(enlace.hash.slice(1));if(destino instanceof HTMLDetailsElement)destino.open=true;}));
abrirCategoria();
