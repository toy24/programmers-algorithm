function solution(n, m) {
    return [gcd(n, m), (n * m) / gcd(n, m)];
}

function gcd(a, b) {
    if (a % b === 0) {
        return b;
    } else {
        return gcd(b, a%b);
    }
}

module.exports = solution;