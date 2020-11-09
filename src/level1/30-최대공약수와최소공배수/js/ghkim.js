function solution(n, m) {

    function GCD( a, b){ //최대공약수
        if (b == 0) { 
            return a;
        }
        else {
            return GCD(b, a%b);
        }
    }
    
    var gcd = GCD(n,m);

    return [gcd, gcd * (n/gcd) * (m/gcd)];
}

module.exports = solution;