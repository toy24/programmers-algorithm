function solution(s) {    
    return s.split(' ').map((word) => word.split('').map((value, index) => {
        return (index % 2 === 0) ? value.toUpperCase() : value.toLowerCase();
    }).join('')).join(' ');
}

module.exports = solution;