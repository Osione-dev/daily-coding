/* Jbelmud Text
Given a string, return a jumbled version of that string where each word is transformed using the following constraints:
The first and last letters of the words remain in place
All letters between the first and last letter are sorted alphabetically.
The input strings will contain no punctuation, and will be entirely lowercase.*/

function jbelmu(text){
    let words = text.split(" ");
    let resultWorld = [];
    for(let word of words){
        if(word.length <= 2){
            resultWorld.push(word);
        }else{
            let firstLetter = word[0];
            let middleLetter = word.slice(1,-1);
            let lastLetter = word[word.length -1];
            let sortedMiddle = middleLetter.split("").sort().join("");
            let newWord = firstLetter + sortedMiddle + lastLetter;
            resultWorld.push(newWord);
        }
    }
    return resultWorld.join(" ");
}

console.log(jbelmu("hello world"));