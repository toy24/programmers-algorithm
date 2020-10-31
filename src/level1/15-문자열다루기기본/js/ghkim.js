function solution(s) {
    if ( s.length !== 4 && s.length !== 6) {
        return false;
    }
    s = s.split('');
    for(var i = 0; i < s.length; i++) {
        var temp = s[i].charCodeAt()
        if (temp < 48 || temp > 57) {
            return false;
        }
    }
    return true;
}