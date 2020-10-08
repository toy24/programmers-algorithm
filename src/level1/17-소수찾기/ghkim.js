function solution(n) {
    var primeNum = [2];
    for(var num = 3; num <= n; num ++) {
        var isPrime = true;
        for (var i = 0; primeNum[i] <=  Math.sqrt(num); i++){
            if( num%primeNum[i] === 0) {
                isPrime = false;
                break;
            }
        }
        if (isPrime) {
            primeNum.push(num);
        }
    }
    return primeNum.length;
}