function sortear() {
  const min = 1;
  const max = 100;
  const numero = Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById("resultado").innerText = "Número sorteado: " + numero;
}
