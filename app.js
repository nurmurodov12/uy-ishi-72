// 1 chala

// 2
// const branches = [
//     { name: "Toshkent", staff: 50 },
//     { name: "Samarqand", staff: 30 },
//     { name: "Buxoro", staff: 20 },
//     { name: "Andijon", staff: 15 }
// ]
// const newBranch = { name: "Xiva", staff: 10 };
// const [mainBranch, subBranch, ...otherBranch] = branches

// const allOtherBranches = [...otherBranch, newBranch]
// console.log(allOtherBranches);


// -------------------------------------------------------------- ->
// function marsdagiVazn(yerdagiVazn) {
//     return (yerdagiVazn * 38) / 100
// }

// console.log(marsdagiVazn(80));

// 4 chala


// 5
// const stringManipulation = (string) => {
//     if (typeof string === "string") {
//         let newStr = ""
//         const notAdd = "!@#$%^&*()';:?><`:"

//         for (let i of string) {
//             if (!notAdd.includes(i)) {
//                 newStr += i
//             }
//         }
//         let strToArr = newStr.split(" ").reverse()

//         let newArr = []
//         for (let i of strToArr) {
//             newArr.push(i.charAt(0).toUpperCase() + i.slice(1, i.length))
//         }
//         return newArr.join(" ")
//     }


// }
// console.log(stringManipulation("s@al$%lo^m dun#y$o! e$k(a!n$"));


// 7-masala
// function pulOtkazish(balance, amount) {
//     try {
//         if (amount <= 0) {
//             throw "kiritilgan balans 0 dan katta bulishi shart"
//         } else if (balance < amount) {
//             throw "mablag yetarli emas iltmos boshqa summa kiriting"
//         } else {
//             return balance - amount
//         }
//     } catch (error) {
//         return `xato aniqlandi, ${error}`
//     }
// }

// console.log(pulOtkazish(500, 100));

// 9

// function createHistoryTracker(value) {
//     let historyArr = [value]

//     function setValue(newValue) {
//         historyArr.push(newValue)
//     }

//     function undo() {
//         historyArr.pop()
//     }

//     function getValue() {
//         return historyArr
//     }

//     return {
//         setValue,
//         undo,
//         getValue
//     }

// }

// const history = createHistoryTracker(14)

// history.setValue("temur")

// history.undo()

// console.log(history.getValue());
``