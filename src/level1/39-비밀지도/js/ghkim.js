function solution(n, arr1, arr2) {
    arr1 = arr1.map((element,index )=> {
        var temp =(element | arr2[index]).toString(2);
        while(temp.length < n) {
            temp = '0' + temp;
        }
        return temp.split('').map(b => {
            if (b === '1') {
                return '#';
            } else {
                return ' ';
            }
        }).join('');
    });
    return arr1;
}

module.exports = solution;