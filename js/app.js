// === DOM === //
const degreesSwitcher = document.querySelectorAll(".degrees-switcher")
const timeStamp = document.getElementById("time-stamp")
const hourlyContainer = document.getElementById("hourly-details-card-container")

degreesSwitcher.forEach( (oneSwitch) => {
    oneSwitch.addEventListener("click", () => {
        if(oneSwitch.classList.contains("temperature-is-active")){
            oneSwitch.classList.remove("temperature-is-active")
        }
        
        oneSwitch.classList.add(".temperature-is-active")
    })
})

// === Actual time === //
const actualDate = new Date()
const actualWeekDay = actualDate.getDay()
const actualDay = actualDate.getDate()
const actualHour = actualDate.getHours()
const actualMonth = actualDate.getMonth() + 1
let actualWeekDayParsed = ""
let actualMontParsed = ""

    switch (actualWeekDay) {
      case 0:
        actualWeekDayParsed ="Neděle"
        break;
      case 1:
        actualWeekDayParsed ="Pondělí"
        break;
      case 2:
        actualWeekDayParsed ="Úterý"
        break;
      case 3:
        actualWeekDayParsed ="Středa"
        break;
      case 4:
        actualWeekDayParsed ="Čtvrtek"
        break;
      case 5:
        actualWeekDayParsed ="Pátek"
        break;
      case 6:
        actualWeekDayParsed ="Sobota"
        break;
      default:
        break;
    }

    switch (actualMonth) {
        case 1:
            actualMontParsed ="ledna"
        break;
        case 2:
            actualMontParsed ="února"
        break;
        case 3:
            actualMontParsed ="března"
        break;
        case 4:
            actualMontParsed ="dubna"
        break;
        case 5:
            actualMontParsed ="května"
        break;
        case 6:
            actualMontParsed ="června"
        break;
        case 7:
            actualMontParsed ="července"
        break;
        case 8:
            actualMontParsed ="srpna"
        case 9:
            actualMontParsed ="září"
        case 10:
            actualMontParsed ="října"
        break;
        case 11:
            actualMontParsed ="listopadu"
        case 12:
            actualMontParsed ="prosince"
        break;
      default:
        break;
    }

timeStamp.textContent = `${actualWeekDayParsed}`+ ` ${actualDay}.` +`  ${actualMontParsed} ` + `${actualHour}:00`
