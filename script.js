function cal(event) {
    let a = document.getElementById('billAmount').value;
    let b = document.getElementById('tip').value;
    let c = (b / 100) * a;
    let d = document.getElementById('total');
    let total = Number(a) + Number(c);
    d.innerText = isNaN(total) ? 'Enter valid numbers' : total.toFixed(2);
}
