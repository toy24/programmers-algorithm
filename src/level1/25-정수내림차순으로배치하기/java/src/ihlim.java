import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

class Solution {
    public long solution(long n) {
        long answer = 0;
        long position = 1;
        long next = n;
        List<Long> list = new ArrayList<>();

        while (next > 0) {
            list.add(next % 10);
            next = next / 10;
            position *= 10;
        }

        List<Long> sortedList = list.stream().sorted((o1, o2) -> (int) (o2 - o1)).collect(Collectors.toList());

        for (Long a : sortedList) {
            position /= 10;
            answer += a * position;
        }

        return answer;
    }
}