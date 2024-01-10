
function reverseCalculate(price, tax) {
    return price * (100 / (100 + (tax || 0)))
}

function calculateInclusivePrice(price, tax) {
    let inclusive = price + (price * ((tax || 0) / 100))
    return inclusive
}

function calculateExclusivePrice(price, tax) {
    let taxAmount = price * (tax || 0) / 100
    return price + taxAmount
}

export {
    reverseCalculate,
    calculateInclusivePrice,
    calculateExclusivePrice,
}