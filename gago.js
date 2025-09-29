// function replaceSubstring(str,search, replace){
//     return str.split(search).join(replace)
// }

// console.log(replaceSubstring("hello world", "world", "there"));
// console.log(replaceSubstring("abc abc abc","abc", "123"));

function replaceSubstring(str, search, replace) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (str.substring(i, i + search.length) === search) {
            result += replace;
            i += search.length - 1;
        }else{
            result += str[i]
        }
    }
    return result
}

console.log(replaceSubstring("hello world", "world", "there"));
console.log(replaceSubstring("abc abc abc", "abc", "123"));
