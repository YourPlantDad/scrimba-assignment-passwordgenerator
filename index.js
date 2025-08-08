passwordLengthRangeEl = document.getElementById("password-length")
lengthDisplayEl = document.getElementById("length-display")

generateButtonEl = document.getElementById("generate-btn")

uppercaseCheckbox = document.getElementById("uppercase-checkbox")
uppercaseCheckbox.checked = true
lowercaseCheckbox = document.getElementById("lowercase-checkbox")
lowercaseCheckbox.checked = true
numbersCheckbox = document.getElementById("numbers-checkbox")
numbersCheckbox.checked = true
symbolsCheckbox = document.getElementById("symbols-checkbox")
symbolsCheckbox.checked = true

passwordOneEl = document.getElementById("password-one")
passwordTwoEl = document.getElementById("password-two")

let library = {
    uppercase: ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"],
    lowercase: ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"],
    numbers: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    symbols: ["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"],
    getCurrent() {
        let current= []
        if (uppercaseCheckbox.checked) {
            current = current.concat(this.uppercase)
        } if (lowercaseCheckbox.checked) {
            current = current.concat(this.lowercase)
        } if (numbersCheckbox.checked) {
            current = current.concat(this.numbers)
        }if(symbolsCheckbox.checked) {
            current = current.concat(this.symbols)
        }
        return current
    }
}

let user = {
    passwordLength: 20,
    passwordResultOne: "",
    passwordResultTwo: ""
}

function generatePassword() {
    user.passwordResultOne = ""
    user.passwordResultTwo = ""
    const characterArray = library.getCurrent()
    if (characterArray.length === 0) {
        alert("Choose at least one characterset!")
        return
    } 
    for (let i = 0; i < user.passwordLength; i++) {
        const randomCharOne = characterArray[Math.floor(Math.random() * characterArray.length)]
        user.passwordResultOne += randomCharOne
        const randomCharTwo = characterArray[Math.floor(Math.random() * characterArray.length)]
        user.passwordResultTwo += randomCharTwo
    }
    passwordOneEl.textContent = user.passwordResultOne
    passwordTwoEl.textContent = user.passwordResultTwo
}

function copyText(element) {
  textToCopy = element.textContent;
  navigator.clipboard.writeText(textToCopy)
    .then(() => {
      alert('Password copied to clipboard!')
    })
}

passwordLengthRangeEl.value = user.passwordLength;
lengthDisplayEl.textContent = passwordLengthRangeEl.value
passwordLengthRangeEl.addEventListener("input", function() {
    lengthDisplayEl.textContent = this.value
    user.passwordLength = this.value
})

generateButtonEl.addEventListener("click", generatePassword)
generatePassword()