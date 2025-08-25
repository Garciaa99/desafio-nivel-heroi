function nivelHeroi(nome, xp) {
  xp = parseInt(xp);
 
  let nivel = "";

  if (xp < 1000) {
    nivel = "Ferro";
  } else if (xp <= 2000) {
    nivel = "Bronze";
  } else if (xp <= 5000) {
    nivel = "Prata";
  } else if (xp <= 7000) {
    nivel = "Ouro";
  } else if (xp <= 8000) {
    nivel = "Platina";
  } else if (xp <= 9000) {
    nivel = "Ascendente";
  } else if (xp <= 10000) {
    nivel = "Imortal";
  } else {
    nivel = "Radiante";
  }

  return `O herói ${nome} está no nível ${nivel}`;
}

function verificarNivel() {
  let nome = document.getElementById("nome").value;
  let xp = document.getElementById("xp").value;

  let resultado = nivelHeroi(nome, xp);

  document.getElementById("resultado").innerText = resultado;
}