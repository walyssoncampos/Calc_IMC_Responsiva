const form = document.getElementById("form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    const imc = (weight / (height * height)).toFixed(2);

    const value = document.getElementById('value');
    let descricao = '';

    value.classList.add('atencao');

    document.getElementById('infos').classList.remove('hidden');

    if(imc < 18.5){
        descricao = 'Fique atento! Você está abaixo do peso ideal para sua altura.'
    } 
    else if(imc >= 18.5 && imc <= 25){
        descricao = 'Parabéns! Você está no peso ideal para sua altura.'
        value.classList.remove('atencao')
        value.classList.add('normal')
    } 
    else if(imc > 25 && imc <= 30){
        descricao = 'Fique atento! Você está com sobrepeso.'
    }
    else if(imc > 30 && imc <= 35){
        descricao = 'Cuidado! Você está com obesidade moderada. Dedique-se em realizar exercícios físicos.'
    }
     else if(imc > 35 && imc <= 40){
        descricao = 'Cuidado! Você está com obesidade severa. Dedique-se em realizar exercícios físicos.'
    }
    else {
        descricao = 'Cuidado! Você está com obesidade morbida.'
    }

    value.textContent = imc.replace('.', ',');
    document.getElementById('descricao').textContent = descricao;



});