let num = +prompt("Write two-digit number")
while (num < 100) {
    num += 7
    if (num > 100) {
        console.log(num)
    }
}


let N = +prompt("N?")
while (N > 0) {
    N--
    console.log("This is cycle")
}


let a = 100
while (a < 1000) {
    if (a % 100 == 0) {
        console.log(a)
        a += 100
    }
}

let b = 11
let sum = 0
while (b <= 99){
    sum += b 
    b += 2
}
console.log(sum)



let c = (11+99)*45/2
console.log(c)




