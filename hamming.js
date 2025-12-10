const hamming = (str1, str2) => {
    if (str1.length !== str2.length) {
        throw new Error("strings must be of equal length");
    }

    let distance = 0;
    for(let i=0; i<str1.length; i++) {
       if(str1[i] !== str2[i]) {
        distance++;
       }
}
return distance;
}

console.log(hamming("karolin", "kathrin")); // Output: 3
console.log(hamming("1011101", "1001001"));