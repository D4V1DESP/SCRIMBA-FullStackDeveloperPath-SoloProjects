const colorType = document.getElementById("colorType")
const colorInput = document.getElementById("color")
const button = document.getElementById("button")
const colorRectangle = document.querySelectorAll(".color-rectangle")
const colorHex = document.querySelectorAll(".color-hex")
const span = document.querySelectorAll("span")


button.addEventListener("click", () => {
    console.log(colorInput.value)
    fetch(`https://www.thecolorapi.com/scheme?hex=${colorInput.value.replace("#", "")}&mode=${colorType.value}`)
    .then(re => re.json())
    .then(data => {
            const hexColors = []
            data.colors.map(color => {
                hexColors.push(color.hex.value)
            })
            console.log(hexColors)
            colorRectangle.forEach((rectangle, index) => {
                rectangle.style.backgroundColor = hexColors[index]
            })
            colorHex.forEach((rectangle, index) => {
                rectangle.textContent = hexColors[index]
            })
    });
})

span.forEach(span => {
    span.addEventListener("click", () => {
        navigator.clipboard.writeText(span.textContent)
        showPopUp()
    })
})

colorRectangle.forEach(colorRectangle => {
    colorRectangle.addEventListener("click", () => {
        navigator.clipboard.writeText(colorRectangle.style.backgroundColor)
        showPopUp()
    })
})

function showPopUp() {
    const popup = document.getElementById("popup");
    popup.classList.add('show');
    
    // Remove the show class after the animation completes
    setTimeout(() => {
        popup.classList.remove('show');
    }, 1000);
}









