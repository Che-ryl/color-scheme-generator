/* favicon
position on any screen */

const colorForm = document.getElementById("color-form")
const colorSchemeContainer = document.getElementById("color-scheme-container")
const getcolorScheme =  document.getElementById("get-color-scheme")
const colorInput = document.getElementById("color-input")

function getColor(color='f55a5a') {
    fetch(`https://www.thecolorapi.com/id?hex=${color}`)
        .then(res => res.json())
        .then(data => console.log(data))
}
getColor()

function getScheme(color='f55a5a', mode='monochrome') {
    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(data => {
        /*colorSchemeContainer.innerHTML = `
            <img 
            id ="color-scheme-img"
            src="${data.image.bare}"
            alt="Color Scheme"
            />` 
        */            
            data.colors.map(color =>{
                colorSchemeContainer.innerHTML += `
                <div class="color-scheme-img" style="background-color: ${color.hex.value}; width: 90px; height: 200px;">
                <span class="hex-value">${color.hex.value}</span>
                </div>
                `
            })   
        console.log(data.colors)
    })
}
getScheme()

colorForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const colorFormData = new FormData(colorForm)
    const color = colorFormData.get('color')
    const mode = colorFormData.get('schemes')
    getColor(color.replace('#', ''))
    colorSchemeContainer.innerHTML = ""
    getScheme(color.replace('#', ''), mode.toLowerCase())
    console.log(color)
    console.log(mode)
    console.log(colorFormData)
})

