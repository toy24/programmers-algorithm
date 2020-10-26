function solution(a, b) {
    var DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    var date = new Date('2016 ' + a + ' ' + b);
    return DAYS[date.getDay()];
}

module.exports = solution;