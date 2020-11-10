function solution(numbers, hand) {
    const leftArray = [1, 4, 7, '*'];
    const middleArray = [2, 5, 8, 0];
    const rightArray = [3, 6, 9, '#'];
    let left = '*';
    let right = '#';
    
    function returnLeft(value) {
        left = value;
        return "L";
    }
    
    function returnRight(value) {
        right = value;
        return "R";
    }
    
    return numbers.map((value) => {
        if(leftArray.includes(value)) { // 왼쪽 키 값
            return returnLeft(value);
        }
        
        if(rightArray.includes(value)) { // 오른쪽 키 값
            return returnRight(value);
        }
        
        const targetValueIndex = middleArray.indexOf(value);
    
        // 왼쪽 이동 계산
        let leftMoveCount = 0;
        if (middleArray.indexOf(left) > -1) {
            leftMoveCount = Math.abs(targetValueIndex - middleArray.indexOf(left));
        } else {
            let leftIndex = leftArray.indexOf(left);
            leftMoveCount = Math.abs(leftIndex - targetValueIndex) + 1;
        }

        // 오른쪽 이동 계산
        let rightMoveCount = 0;
        if (middleArray.indexOf(right) > -1) {
            rightMoveCount = Math.abs(targetValueIndex - middleArray.indexOf(right));
        } else {
            let rightIndex = rightArray.indexOf(right);
            rightMoveCount = Math.abs(rightIndex - targetValueIndex) + 1;
        }

        if (leftMoveCount === rightMoveCount) {
            if (hand === "right") {
                return returnRight(value);
            } else {
                return returnLeft(value);
            }
        } else if (leftMoveCount < rightMoveCount){
            return returnLeft(value);
        } else {
            return returnRight(value);
        }
    }).join("");
}

module.exports = solution;