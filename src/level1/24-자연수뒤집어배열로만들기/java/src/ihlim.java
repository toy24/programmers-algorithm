import java.util.ArrayList;
import java.util.List;

class Solution {
    public int[] solution(long n) {
        long next = n;
        List<Long> list = new ArrayList<>();

        while (next > 0) {
            list.add(next % 10);

            next = next / 10;
        }

        int[] answer = new int[list.size()];

        for (int i = 0; i < answer.length; i++) {
            answer[i] = list.get(i).intValue();
        }

        return answer;
    }
}