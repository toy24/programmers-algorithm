function solution(n, arr1, arr2) {
    return ((arr1.map((value, index) => {
        return (fillZero(n, (value | arr2[index]).toString(2)).split('')).map((val, i) => {
            return val === '1' ? '#' : ' ';
        }).join('');
    })))
}

function fillZero(width, str){
    return str.length >= width ? str:new Array(width-str.length+1).join('0')+str;
}

module.exports = solution;