let price = 1049;
let quantity = 1;

function updateQty(change) {
  quantity = Math.max(1, quantity + change);
  document.getElementById("qty").value = quantity;
  let subtotal = price * quantity;
  document.getElementById("subtotal").innerText = `₹${subtotal.toFixed(2)}`;
  document.getElementById("summary-subtotal").innerText = `₹${subtotal.toFixed(2)}`;
  document.getElementById("summary-total").innerText = `₹${subtotal.toFixed(2)}`;
}
