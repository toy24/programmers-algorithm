import java.util.*;
import java.util.stream.Collectors;

class Solution {
    public int solution(int[] d, int budget) {
        int answer = 0;
        List<Integer> list = Arrays.stream(d).boxed().sorted(Comparator.comparingInt(o -> o)).collect(Collectors.toList());

        for (Integer a : list) {
            budget -= a;

            if (budget < 0) {
                break;
            } else {
                answer += 1;
            }
        }

        return answer;
    }
}