function solution(arr1, arr2) {
    var answer = [[]];

    arr1.map((a1,i )=> {
        a1.forEach((element,j )=> {
            a1[j] = element + arr2[i][j];
        });
        return a1;
    });

    return arr1;
}

module.exports = solution;