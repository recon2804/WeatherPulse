//=== DOM ===//
const degreesSwitcher = document.querySelectorAll(".degrees-switcher")

degreesSwitcher.forEach( (oneSwitch) => {
    oneSwitch.addEventListener("click", () => {
        if(oneSwitch.classList.contains(".temperature-is-active")){
            oneSwitch.classList.remove(".temperature-is-active")
        } else {
            oneSwitch.classList.add(".temperature-is-active")
        }
        
        
    })

})