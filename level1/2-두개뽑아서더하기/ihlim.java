import java.util.*;

class Solution {
    public int[] solution(int[] numbers) {
        Map<Integer, Integer> answerTree = new TreeMap<>();

        for (int i = 0; i < numbers.length; i ++) {
            for (int j = 0; j < numbers.length; j ++) {
                if (i != j) {
                    int sum = numbers[i] + numbers[j];
                    answerTree.putIfAbsent(sum, sum);
                }
            }
        }

        int answerIndex = 0;
        int[] answer = new int[answerTree.values().size()];
        List<Integer> list = new ArrayList<>(answerTree.values());

        for (Integer i : list) {
            answer[answerIndex++] = i;
        }

        return answer;
    }
}