function desabilitarOptions(nomeQuestao) {
  let options = document.getElementsByName(nomeQuestao);
  options.forEach((option) => {
    if (!option.checked) {
      option.disabled = true;
    }
  });
}

function playSound() {
  let clickSound = document.getElementById("selecionaSom");
  clickSound.play();
}

function submitQuiz() {
  let respostasCorretas = {
    q1: "C",
    q2: "B",
    q3: "C",
    q4: "B",
    q5: "D",
    q6: "C",
    q7: "B",
    q8: "B",
    q9: "C",
    q10: "C",
  };

  const form = document.querySelector("form");
  let score = 0;

  for (key in respostasCorretas) {
    let respostaUsuario = form.elements[key].value;
    if (respostaUsuario === respostasCorretas[key]) {
      score++;
    }
  }
  const resultado = document.getElementById("resultado");

  const imagem = document.createElement("img");

  if (score == 0) {
    const errouTudo = document.getElementById("errarTudo");
    errouTudo.play();
    imagem.src = "imagens/errarTudo.png";
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!, o peixe escapou!`;
    resultado.appendChild(imagem);
  } else if (score > 1 && score < 4) {
    const acertar3 = document.getElementById("acertar3");
    acertar3.play();
    imagem.src = "imagens/acertar3.png";
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!, coloque mais força nesse molinete!`;
    resultado.appendChild(imagem);
  } else if (score > 3 && score < 7) {
    const acertar6 = document.getElementById("acertar6");
    acertar6.play();
    imagem.src = "imagens/acertar6.png";
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!, tente outra isca!`;
    resultado.appendChild(imagem);
  } else if (score > 6 && score < 10) {
    const acertar9 = document.getElementById("acertar9");
    acertar9.play();
    imagem.src = "imagens/acertar9.png";
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!, quase fisgou!`;
    resultado.appendChild(imagem);
  } else if (score == 10) {
    const acertarTudo = document.getElementById("acertarTudo");
    acertarTudo.play();
    imagem.src = "imagens/acertarTudo.png";
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas!, pegou um bitelo!`;
    resultado.appendChild(imagem);
  }

  const reset = document.getElementById("resetButton");
  reset.disabled = false;

  document.getElementById("submitQuizID").disabled = true;
}

function resetQuiz() {
  const form = document.querySelector("form");
  form.reset();

  let options = form.querySelectorAll('input[type="radio"]');
  options.forEach((option) => {
    option.disabled = false;
  });

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "";

    

  document.getElementById("submitQuizID").disabled = false;
  document.getElementById("resetButton").disabled = true;
}
