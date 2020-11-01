import java.util.*;

class Solution {
    public int[] solution(int[] arr, int divisor) {
        int[] answer = Arrays.stream(arr).filter(value -> value % divisor == 0).sorted().toArray();

        if (answer.length == 0) {
            int[] notExist = {-1};

            return notExist;
        }

        return answer;
    }
}