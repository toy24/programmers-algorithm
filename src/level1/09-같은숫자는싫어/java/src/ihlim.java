import java.util.*;

class Solution {
    public int[] solution(int[] arr) {
        List<Integer> result = new ArrayList<>();

        for (int value : arr) {
            if (result.size() > 0) {
                if (value == result.get(result.size() - 1)) {
                    continue;
                }
            }

            result.add(value);
        }

        return result.stream().mapToInt(i -> i).toArray();
    }
}