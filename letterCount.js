function letterOccurence(word) {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    // Checking to make sure word is a string
    if (typeof word !== "string") {
        console.log("Error");
        return;
    }
    // Checking each letter in word to make sure it is a letter in the alphabet.
    // I used a standard for loop instead of for...of because of the support on internet explorer browsers.
    // Not that it matters, it just feels like a good practice to be into so I wanted to do it that way.
    for (i = 0; i < word.length; i++) {
        if (alphabet.indexOf(word[i].toLowerCase()) === -1) {
            console.log("Error");
            return;
        }
    }
    // Scanning each letter of the alphabet to check if it's in the word and then checking how many times that letter is in the word and saving
    // the number of occurances as variable v.
    for (i = 0; i < alphabet.length; i++) {
        if (word.toLowerCase().indexOf(alphabet[i]) !== -1) {
            let v = 0
            for (j = 0; j < word.length; j++){
                if (word[j].toLowerCase() === alphabet[i]) {
                    v ++
                }
            }
            console.log(`${alphabet[i].toUpperCase()} appears ${v} times.`)
        }
    }
}