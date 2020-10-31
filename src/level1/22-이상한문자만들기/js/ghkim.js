function solution(s) {
    var wordIndex = 0;
    return s.split('').map(element => {
       wordIndex = element === ' ' ?  0 : wordIndex+1;
       return wordIndex % 2 === 0 ? element.toLowerCase() : element.toUpperCase();
    }).join(''); 
}

module.exports = solution;