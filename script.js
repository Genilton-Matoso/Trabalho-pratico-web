function enviarMensagem(event) {
  event.preventDefault();
  document.getElementById("msg").innerText = "Mensagem enviada com sucesso!";
}

const elementos = document.querySelectorAll('.fade');

function mostrar() {
  elementos.forEach(el => {
    const topo = el.getBoundingClientRect().top;
    if (topo < window.innerHeight - 50) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', mostrar);
mostrar();