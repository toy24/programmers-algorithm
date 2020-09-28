import java.util.*;

class Solution {
    public int[] solution(int[] array, int[][] commands) {
        int[] answer = new int[commands.length];

        for (int cIndex = 0; cIndex < commands.length; cIndex++) {
            int start = commands[cIndex][0];
            int end = commands[cIndex][1];
            int position = commands[cIndex][2];
            int[] split = Arrays.copyOfRange(array, start - 1, end);

            Arrays.sort(split);
            answer[cIndex] = split[position - 1];
        }

        return answer;
    }
}