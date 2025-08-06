const unitPrice = 259;
const quantityInput = document.getElementById('quantity');
const totalPrice = document.getElementById('total-price');
const increaseBtn = document.getElementById('increase');
const decreaseBtn = document.getElementById('decrease');

function updateprice(qty) {
    totalPrice.textContent = unitPrice * qty;
}
increaseBtn.addEventListener('click', () => {
    let qty = parseInt(quantityInput.value);
    qty++;
    quantityInput.value = qty;
    updateprice(qty)
});

decreaseBtn.addEventListener('click', () => {
    let qty = parseInt(quantityInput.value);
    if (qty > 1) {
        qty--;
        quantityInput.value = qty;
        updateprice(qty)
    }
})

const addtocart=()=>{
    const msg=document.getElementById('message')
    msg.style.display='block';

    setInterval(()=>{
        msg.style.display='none';

    },2000)
}