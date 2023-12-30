
function calculateTotalSellPrice(price, tax, tax_type) {
    if (tax_type == 'inclusive') {
        let totalPrice = price * (tax / 100);
        return Number(totalPrice + price)
    } else {
        return price
    }
}

export default calculateTotalSellPrice