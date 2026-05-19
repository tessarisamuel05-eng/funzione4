let str = ('i topi non avevano nipoti');
str = str.replace(/\W/g, "")
let palindrome = str.split('').reverse().join('');
if (str == palindrome) {
    console.log('La stringa è palindroma');
} else {
    console.log('La stringa non è palindroma');
}
