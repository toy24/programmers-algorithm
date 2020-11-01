import java.util.*;

class Solution {
    public int solution(int n, int[] lost, int[] reserve) {
        int answer = 0;
        int[] student = new int[n];

        Arrays.fill(student, 1);

        for (int l : lost) {
            student[l - 1] -= 1;
        }

        for (int r : reserve) {
            student[r - 1] += 1;
        }

        for (int now = 0; now < student.length; now ++) {
            int prev = now - 1;
            int next = now + 1;

            if (student[now] > 1) {
                if (prev >= 0 && student[prev] == 0) {
                    student[prev] += 1;
                    student[now] -= 1;
                } else if(next < student.length && student[next] == 0) {
                    student[next] += 1;
                    student[now] -= 1;
                }
            }
        }

        for (int s : student) {
            if (s > 0) {
                answer += 1;
            }
        }

        return answer;
    }
}