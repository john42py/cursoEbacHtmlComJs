const formula = document.getElementById('calc_number');

function numeroMaior(numA, numB){
    return numA < numB
}

formula.addEventListener('submit', function(event){
    event.preventDefault();
    const numeroA = parseInt(document.getElementById('numberA').value);
    console.log(typeof(numeroA))
    const numeroB = parseInt(document.getElementById('numberB').value);
    console.log(numeroB)

    const mensagemB = `Número B: <b> ${numeroB }</b>&nbsp; maior do que o Número A: <b> ${numeroA } </b>`;
    const mensagemA = `Número A: <b> ${numeroA }</b>&nbsp; maior do que o Número B: <b> ${numeroB } </b>`;


    let mensagemAB = document.querySelector('.message_return');
    const valbol = numeroMaior(numeroA, numeroB)

    if(valbol) {
        mensagemAB.innerHTML = mensagemB;
        mensagemAB.style.backgroundColor = '#84d8bc';
    }else {
        mensagemAB.innerHTML = mensagemA;
        mensagemAB.style.backgroundColor = '#b17c51';
    }

    document.getElementById('numberA').value = '';
    document.getElementById('numberB').value = '';

})







