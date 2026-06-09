
function alterarStatus(id) {
    let game = document.getElementById(`game-${id}`);
    let botao = game.querySelector('.dashboard__item__button');
    let img = game.querySelector('.dashboard__item__img');

    if (botao.classList.contains('dashboard__item__button--return')) {
        botao.classList.remove('dashboard__item__button--return');
        img.classList.remove('dashboard__item__img--rented');
        botao.innerHTML = 'Alugar';
    } else {
        botao.classList.add('dashboard__item__button--return');
        img.classList.add('dashboard__item__img--rented');
        botao.innerHTML = 'Devolver';
    }

}
