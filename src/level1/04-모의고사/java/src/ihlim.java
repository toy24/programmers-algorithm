import java.util.*;

class Solution {
    public int[] solution(int[] answers) {
        List<Integer> correct = new ArrayList<>();
        int[][] moonsonHanyda = {
                {1, 2, 3, 4, 5},
                {2, 1, 2, 3, 2, 4, 2, 5},
                {3, 3, 1, 1, 2, 2, 4, 4, 5, 5}
        };

        for (int i = 0; i < 3; i++) {
            int moonLength = moonsonHanyda[i].length;
            correct.add(i, 0);

            for (int j = 0; j < answers.length; j++) {
                if (answers[j] == moonsonHanyda[i][j % moonLength]) {
                    correct.set(i, correct.get(i) + 1);
                }
            }
        }

        List<Integer> answerList = new ArrayList<>();
        int max = Collections.max(correct);
        int size = correct.size();

        for (int i = 0; i < size; i++) {
            int num = correct.get(i);

            if (num == max) {
                answerList.add(i + 1);
            }
        }

        return answerList.stream().mapToInt(i -> i).toArray();
    }
}