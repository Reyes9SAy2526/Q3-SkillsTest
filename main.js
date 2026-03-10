function checkDetails(){

    const ticPrice = 250.00;
    const adFee = 50.00;

    let tic_Qty = Number(document.getElementById("ticQty").value);

    let subTot = ticPrice * tic_Qty;
    let totalPrice = subTot + adFee;

    document.getElementById("subT").value = subTot.toFixed(2);
    document.getElementById("total").value = totalPrice.toFixed(2);

}
