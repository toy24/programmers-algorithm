function solution(skill, skill_trees) {
  if (!/^[A-Z]{1,26}$/.test(skill)) {
    throw new TypeError();
  }

  if (!(1 <= skill_trees.length && skill_trees.length <= 20)) {
    throw new RangeError();
  }

  if (skill_trees.some((skill_tree) => skill_tree < 2 || skill_tree > 26)) {
    throw new TypeError();
  }

  const skills = skill.split('');
  return skill_trees.filter((tree) => {
    let current = 0;
    const userSkill = tree.split('');

    for (let i = 0; i < userSkill.length; i++) {
      const next = skills.indexOf(userSkill[i]);
      if (current < next) {
        return false;
      } else if (current === next) {
        current++;
      }
    }

    return true;
  }).length;
}

module.exports = solution;
