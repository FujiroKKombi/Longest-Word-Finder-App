function findLongestWordLength (str) {
  let arrWords = str.split(" ");
  let i = 0;
  let maxLength = 0;
  while (i < arrWords.length) {
    if (arrWords[i].length > maxLength) {
      maxLength = arrWords[i].length
    }
    i++;
  }
  return maxLength;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));