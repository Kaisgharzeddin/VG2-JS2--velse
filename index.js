const tall = [12, 5, 8, 130, 44, 8, 5, 130]

// oppgave 1 a
document.getElementById("1a").innerHTML = tall

// oppgave 1 b
tall1b = tall.reverse()

document.getElementById("1b").innerHTML = tall1b

// oppgave 1 c

tall.reverse()

document.getElementById("oppg1cbutt").addEventListener("click", function () {
    console.clear()
    tall.map((v,i) => console.log(`${i} : ${v}`))
})

// oppgave 1 d

tall1d1 = tall.reduce((a,b) => (a+b))
tall1d2 = tall1d1 / (tall.length)
document.getElementById("1d").innerHTML = `sum: ${tall1d1}, gjennomsnitt: ${tall1d2}`

// oppgave 2 a

function minVerdi(list) {
    for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < list.length; j++) {
            if (list[j] > list[j+1]) {
                let temp = list[j+1]
                list[j+1] = list[j]
                list[j] = temp
            }
        }
    }
    return list[0]
}
 
console.log(minVerdi(tall));
 
function maxVerdi(list) {
    for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < list.length; j++) {
            if (list[j] < list[j+1]) {
                let temp = list[j+1]
                list[j+1] = list[j]
                list[j] = temp
            }
        }
    }
    return list[0]  
}
console.log(maxVerdi(tall));
 
// B
 
function kvadrat(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        nyList.push(list[i]**2)
    }
    return nyList
}
console.log(kvadrat(tall));
 
// C
 
function partall(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        if (list[i] % 2 == 0) {
            nyList.push(list[i])
        }
    }
    return nyList
}

console.log(partall(tall));


document.getElementById("submit").addEventListener("click", function() {
    let malValReal = Number(document.getElementById("malVal").value);
 
    console.log(tall.indexOf(malValReal));
})
 
// E
 
function duplikat(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        if (list.indexOf(list[i]) == i) {
            nyList.push(list[i])
        }
    }
    return nyList
}
console.log(duplikat(tall));






