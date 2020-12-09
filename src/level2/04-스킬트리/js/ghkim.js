function solution(skill, skill_trees) {
    var skill_arr = skill.split('');
    var answer = 0;
    skill_trees.forEach( str => {
        var temp = '';
        str.split('').forEach(alp => {
            if (skill_arr.includes(alp)){
                temp += alp;
            }
        })
        if (temp === skill.slice(0,temp.length)) {
            answer ++;
        }
    })
    return answer;
}

module.exports = solution;