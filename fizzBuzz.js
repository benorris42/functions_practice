function fizzBuzz(n) {
    if (!Number.isInteger(n) || n < 1 || n > 99) {
        console.log("Error");
        return;
    }
    else {
        for (i = 1; i <= n; i++) {
            let fizz = ""
            let buzz = ""
            if (i % 3 !== 0 && i % 5 !== 0) {
                console.log(i);
            }
            else {
                if (i % 3 === 0) {
                    fizz = "Fizz";
                }
                if (i % 5 === 0) {
                    buzz = "Buzz";
                }
                console.log(fizz + buzz);
            }
        }
    }
}