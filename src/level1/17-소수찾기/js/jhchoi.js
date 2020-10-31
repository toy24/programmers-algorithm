function solution(n) {    
    var numberArray = Array(n).fill(true);
    numberArray[0] = false;
    
    var aPrime = [];
    for (var i = 2; i <= Math.sqrt(n); i++) {
        for (var j = 2; j <= Math.sqrt(n); j++) {
            
            if ( j % i === 0) {
                aPrime.push(i);
                break;
            }
        }
    }
    
    for (var i = 0; i < aPrime.length; i++) {
        for (var j = 2; j <= n; j++) {
            var iNoPrime = aPrime[i] * j;
            if (iNoPrime > n) {
                break;
            }
            numberArray[iNoPrime - 1] = false;
        }
    }
    
    return numberArray.filter((value) => value === true).length;
}

module.exports = solution;