const turncateString =(str, num) => {
     if(str.length <= num) {
        return str
     } else {
        return str.slice(0, num) + '...'
     }
}

console.log(turncateString("Hello, world!", 5)); // Output: Hello...

console.log(turncateString("Short", 10)); // Output: Short