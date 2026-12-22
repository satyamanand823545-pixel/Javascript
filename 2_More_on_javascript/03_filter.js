// ::::::::::::::::::: FILTER :::::::::::::::::::::::

// const num = [1,2,3,4,5,6]
// const newNum = num.filter( (n) => n > 4)
// console.log(newNum);
// # ^ if we don't open a scope then we
//   can directly write the condition

// OR

// const num = [1,2,3,4,5,6]
// const newNum = num.filter( (n) => {
//     return n > 4
// })
// console.log(newNum);
// # ^ if we open a scope then we
//   have to use a return keyword

// const nums = [1,2,3,4,5,6,7,8,9,10]
// nums.forEach( (n) => {
//     if(n > 4){
//         nums.push(n)
//     }
// })
// console.log(nums);

const books = [
    { title : 'Book 1', genre: 'fiction',
        publish: 1981, edition : 2004
    },
    { title : 'Book 2', genre: 'Non-fiction',
        publish: 1900, edition : 2005
    },
    { title : 'Book 3', genre: 'History',
        publish: 1950, edition : 2002
    },
    { title : 'Book 4', genre: 'Non-fiction',
        publish: 1947, edition : 2004
    },
    { title : 'Book 5', genre: 'Science',
        publish: 1950, edition : 2005
    },
    { title : 'Book 6', genre: 'fiction',
        publish: 1947, edition : 2002
    },
    { title : 'Book 7', genre: 'history',
        publish: 1900, edition : 2003
    },
    { title : 'Book 8', genre: 'fiction',
        publish: 1981, edition : 2003
    }
]

const userBooks = books.filter( (b) => b.edition == '2004')
const userBook = books.filter( (k) => k.publish < 1981)

// console.log(userBooks);
// console.log(userBook);
