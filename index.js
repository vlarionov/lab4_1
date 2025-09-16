
// Task 1 ---------------------------------------
let firstName = "vladislav"
let lastName = "Larionov"
let result = ""
let char= ""
let subStr = ""


// debugging 
//let inputTest = prompt()
//console.log(inputTest)


function formatFullName(firstName, lastName) {
    // condition check
    
    // the following line also works, provided the user
    //   is asked for a first/last name via the
    //   prompt() function
    //if (firstName ==="" || lastName ==="") {
    
    if (!firstName || !lastName) {
        return(`Invalid name input`)
    }

    else {
        char = firstName.charAt(0)
        char = char.toUpperCase()
        subStr = firstName.substring(1)
        // console.log(`subStr = ${subStr}`)
        firstName = char + subStr

        char = lastName.charAt(0)
        char = char.toUpperCase()
        subStr = lastName.substring(1)
        // console.log(`subStr = ${subStr}`)
        lastName = char + subStr
        

        return `${lastName}, ${firstName}`
    }
}


result = formatFullName(firstName, lastName);

console.log(result)


// Task 2 ---------------------------------------
let price = 2
let quantity = 4
let taxRate = 0.176
let totalCost = 0
let roundNum = 0

function calculateTotalCost(price, quantity, taxRate){

    if ( typeof(price)!== "number" || typeof(quantity)!== "number" || typeof(taxRate)!== "number") {
        return("Invalid input; price, quantity, and tax rate must be positive numbers")
    }
    else if ( price < 0 || quantity < 0 || taxRate < 0 ) {
    	return("Invalid input; price, quantity, and tax rate must be positive numbers")
    }
    else {
        return (price * quantity) * (1 + taxRate)
    }
    
}


totalCost = calculateTotalCost(price, quantity, taxRate)

if (typeof(totalCost)==="string"){
    console.log(totalCost)
}
else {
    // round the total cost appropriately
    roundNum = totalCost.toFixed(2)
    totalCost = Number(roundNum)
    console.log(`Total cost is $${totalCost}`)
}

// Task 3 ---------------------------------------

let age = 19
let isEmployed = false
let eligibility = ""

function checkEligibility (age, isEmployed) {
    if( age <= 18){
        return "You are not eligible"
    }

    else {
        if(isEmployed == true) {
            return "You are eligible"
        }
        else {
            return "You are conditionally eligible"
        }
    }

}

eligibility = checkEligibility (age, isEmployed)
console.log(eligibility)

// Task 4 ---------------------------------------
let discount = 3.26

function calculateTotalCostDis(price, quantity, taxRate, discount = 0){

    if ( typeof(price)!== "number" || typeof(quantity)!== "number" || typeof(taxRate)!== "number") {
        return("Invalid input; price, quantity, and tax rate must be positive numbers")
    }
    else if ( price < 0 || quantity < 0 || taxRate < 0 ) {
    	return("Invalid input; price, quantity, and tax rate must be positive numbers")
    	}
    else {
        return (price * quantity - discount) * (1 + taxRate)
    }
    
}

// no discount provided
totalCost = calculateTotalCostDis(price, quantity, taxRate)

if (typeof(totalCost)==="string"){
    console.log(totalCost)
}
else {
    // round the total cost appropriately
    roundNum = totalCost.toFixed(2)
    totalCost = Number(roundNum)
    console.log(`Total cost without discount is $${totalCost}`)
}

//discount provided
totalCost = calculateTotalCostDis(price, quantity, taxRate, discount)

if (typeof(totalCost)==="string"){
    console.log(totalCost)
}
else {
    // round the total cost appropriately
    roundNum = totalCost.toFixed(2)
    totalCost = Number(roundNum)
    console.log(`Total cost with discount is $${totalCost}`)
}