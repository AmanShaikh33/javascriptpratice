function outer() {
 
    var count = 10;

    function inner() {
        count++ 
        console.log(count);
    }
    return inner;
}

const counter1 = outer();
counter1(); // 1
counter1(); // 2

const counter2 = outer();
counter2(); // ?
