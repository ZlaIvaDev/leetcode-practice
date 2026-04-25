console.log('Big O test chao chao');

const productList = [
    { name: 'laptop', price: 1350 },
    { name: 'keyboard', price: 56 },
    { name: 'monitor', price: 345},
    // imagine theres 9999 more products
    { name: 'tablet', price: 505 },
    { name: 'iphone', price: 1100},
]

function lookupPrice(name, list) {
    for ( let i = 0; i < list.length; i++ ) {
        if (list[i].name === name) {
            console.log(`price of ${name} is ${list[i].price}$.`)
        }
    }
}

lookupPrice('iphone', productList)

// another example
const nums = [0,1,4,7,9];
const letters = [ 'a', 'b', 'c', 'd' ]

function printLists(listOne, listTwo) {
    for (let i=0; i<listOne.length; i++) {
        console.log(listOne[i])
    }
    for (let i=0; i<listTwo.length;i++) {
        console.log(listTwo[i])
    }
}
printLists(nums,letters)
// nested loop ex

const drinks = ['water','tea']
const ppl = ['ivan','kiss','teko']
// function recieves 2 different inputs, lets call them a and b
function servingDrinks(drinklist, personlist) {
    //iterate through imput drinklist -> O(a) linear time
    for (let i=0; i<drinklist.length; i++) {
        //iterates throug personlist -> O(b) linear time
        for (let j = 0; j < ppl.length; j++) {
            console.log(`Gives ${drinklist[i]} to ${personlist[j]}`)
        }
    }
}
//servingDrinks(drinks, ppl)
//another one ! i mean example, lol.
const numbers = [1,2,4];
// f dobija 1 input.
function printTwiceForNoReason(list) {
    // iterira kroz listu, -> O(n) linearno vreme.
    for ( let i=0; i<list.length; i++ ) {
        console.log(list[i])
    } // iterira kroz listu jos jedared, o5 linearno vreme
    for ( let j = 0; j < list.length; j++ ) {
        console.log(list[j])
    }
}

//printTwiceForNoReason(numbers)

// Drop non-dominant terms
// primer o ovome, kaos
const fruits = ['kiwi','banana','jagoda']
//f dobija jedan input
function printAndPair(arr) {
    // iterira kroz listu -> O(n) linearno vreme o5.
    for ( let i = 0; i < arr.length; i++ ) {
        console.log(arr[i])
    }
    // deklarise varijablu -> O(1) konstantno vreme (constant time) 
    const totalPairs = arr.length * arr.length
    // printa datu vrednost -> O(1) konstantno vreme
    console.log('Estimated paired elements length: ', totalPairs)

    //nested loop koja koristi isti arr -> O( n^2 ) quadratic vreme.
    for ( let j = 0; j < arr.length; j++ ) {
        for ( let k = 0; k<arr.length; k++ ) {
            console.log(`${arr[j]} - ${arr[k]}`)
        }
    }
}
//printAndPair(fruits) //-> printa parove ex: 1-1,1-2,1-3,2-1,2-2...
// sledece je space complexity !
// primer

const brojevi = [1,2,3,4,5,6]

function getTotal(nArr) {
    // deklarise varijablu total, -> O(1)
    let total = 0;
    // deklarise varijablu i, -> O(1)
    for ( let i = 0; i < nArr.length; i++ ) {
        total += nArr[i]
    }
    return total;
}
// big O space complexity => O(1) + O(1) => O(2) -> O(1) constant
//getTotal(brojevi)

//example 2
const guests = ['amy', 'adam','jane','johm','alan','ava'];
function bookTables(list) {
    // deklarisemo varijablu - let tables =[] -> O(1)
    let tables = []
    // deklarisemo varijablu i. O(1)
    for ( let i = 0; i < list.length; i++ ) {
        // pushes values based on the list len - O(n)
        tables.push(`Table ${i + 1} is reserved for ${list[i]}`)
    }
    return tables;
}
// big O total => O(1) + O(1) + O(n)
// big O space complexity after dropping constants => O(n) linear
const bookedList = bookTables(guests)
//console.log(bookedList)
// sledeci primer, fibonaci rekurziva!

function fibonacciRecursive(num) {
    // exit condition
    if ( num === 0 ) return 0
    else if ( num === 1 ) return 1
    // else, pozovi funk rekurzivno !
    else return fibonacciRecursive( num - 1 ) + fibonacciRecursive( num - 2 )
}

// fajnali, case study example, aka leetcode problem 00 ! ^^
// kazu ljudi klasicni problem, lol, two sum.

// proba lol
let unsortedNums = [3,6,9,10,1,2,5,4,7,8]
function sumarize(list) {
    let goal = 11;
    for ( let i = 0; i < list.length; i++ ) {
        for ( let j = 0; j < list.length; j++ ) {
            if ((list[i] + list[j] === goal)) {

                console.log(`${list[i]} + ${list[j]} = ${goal}.`)
                list.splice(i, 1)
                list.splice(j, 1)
            }
        }
    }
}
// drugaciji problem odnosno resenje, ali sam uspeo ono sto sam zamislio.
// now, back at it again ! 
const unsortedNrs = [4,2,6,3,1,5,9,7,8,10]

const twoSumBrute = (list, target) => {
    for (let i = 0; i<list.length; i++){
        for (let j = 0; j<list.length; j++) {
            if (list[i] + list[j] === target) {
                return[i,j]
            }
        }
    }
}

// solidno ali ne savrsene, zasto ?
// jer tc => O( n^2 ) aka quadratic space
// sc => O(1) aka constant space
// dakle ako imamo 1000 elemenata , treba nam milion iteracija, lol,
// da, radi, ali je neefikasno! tako da, hajmo bolji primer resenja !