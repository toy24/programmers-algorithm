const solution = (studentCount, lostStudentIdxes, spareStudentIdxes) => {
  if (!(2 <= studentCount && studentCount <= 30)) {
    throw new TypeError();
  }

  if (
    !(
      1 <= lostStudentIdxes.length && lostStudentIdxes.length <= studentCount
    ) ||
    !(1 <= spareStudentIdxes.length && spareStudentIdxes.length <= studentCount)
  ) {
    throw new TypeError();
  }

  const students = Array.from({ length: studentCount }, () => 1);
  // 분실한 체육복을 제거
  lostStudentIdxes.forEach(
    (lostStudentIdx) => (students[lostStudentIdx - 1] = 0)
  );

  // [1] 좌우로 비교하기 위하여 정렬
  // [2] 여벌이 있는데 분실한 경우는 선적용
  // [3] 1일 경우 오른쪽만 비교, 마지막 인덱스일 경우 왼쪽만 비교, 아닐 경우 좌우 비교
  spareStudentIdxes
    .sort()
    .filter((spareIdx) => {
      if (students[spareIdx - 1] === 0) {
        students[spareIdx - 1] = 1;
        return false;
      }

      return true;
    })
    .forEach((spareIdx) => {
      if (spareIdx === 1 && students[spareIdx] === 0) {
        students[spareIdx] = 1;
      } else if (spareIdx === studentCount && students[spareIdx - 2] === 0) {
        students[spareIdx - 2] = 1;
      } else {
        if (students[spareIdx - 2] === 0) {
          students[spareIdx - 2] = 1;
        } else if (students[spareIdx] === 0) {
          students[spareIdx] = 1;
        }
      }
    });

  const answer = students.filter(Boolean).length;
  return answer;
};

module.exports = solution;
