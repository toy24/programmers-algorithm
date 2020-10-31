function solution(s){
    var count = {
        y : 0,
        p : 0
    }
    s.toLowerCase().split('').forEach(element => {
        element === 'y' ? count.y++ : (element === 'p'? count.p++ : null)
    });
    return count.y === count.p;
}