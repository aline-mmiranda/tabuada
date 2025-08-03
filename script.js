const btn = document.querySelector('input#btn');
btn.addEventListener('click', gerar);

function gerar() {
    let num = Number(document.querySelector('input#num').value);
    let tab = document.querySelector('select#tab');
    tab.innerHTML = '';

    for (let i = 0; i <= 10; i++) {
        let item = document.createElement('option');
        item.text = `${num} x ${i} = ${num * i}`;
        tab.appendChild(item);
    }
}