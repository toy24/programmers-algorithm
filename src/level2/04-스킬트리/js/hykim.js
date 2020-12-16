function solution(skill, skill_trees) {
    let skills = skill.split("");
    
    return skill_trees.filter((value) => {
        let index = 0;
        let flag = true;
        value.split("").forEach(val2 => {
            const findIndex = skills.indexOf(val2);
            if (findIndex > index) {
                flag = false;
                return false;
            } else if (findIndex === index) {
                index++;
            }
        });
        return flag;
    }).length;
}

module.exports = solution;