function calculateDiscount(){
    let salesPrice = document.getElementById("bill").value 
    let discountPercentage = document.getElementById("tip").value
    let discountCalculation = (salesPrice * discountPercentage)/100
    let discount = "Your discount is N" + discountCalculation
    let totalPayment = salesPrice- discountCalculation
    document.getElementById("result").innerHTML = discount
    document.getElementById("total").innerHTML = "You will pay N" + totalPayment
}