const priceDisplay = document.getElementById("price-display")
const investBtn = document.getElementById("invest-btn")
const investmentAmount = document.getElementById("investment-amount")
const investmentSummary = document.getElementById("investment-summary")
const investmentDialog = document.querySelector("dialog")
const closeDialogBtn = document.querySelector("dialog button")

function priceGenerator(){
 
    let randomGoldPrice = Math.random() * 2000 + 2000
    priceDisplay.textContent = randomGoldPrice.toFixed(2)

}

setInterval(() => priceGenerator()
, 1000)


investBtn.addEventListener("click", (e) => {
    const investmentAmountValue = investmentAmount.value
    const goldAmount = investmentAmountValue / priceDisplay.textContent
    
    fetch("/buyGold", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            investmentAmount: investmentAmount.value,
            price : priceDisplay.textContent,
            goldAmount : goldAmount.toFixed(2)
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data)
    })
    
    e.preventDefault()

    investmentSummary.textContent = `You just bought ${goldAmount.toFixed(2)} ounces (ozt) for £${investmentAmountValue}. \n You will receive documentation shortly.`
    investmentDialog.showModal()
})

closeDialogBtn.addEventListener("click", () => {
    investmentDialog.close()
})
    
