import java.util.*;

class Solution {
    public int[] solution(int[] arr) {
        int min = Arrays.stream(arr).min().getAsInt();
        List<Integer> result = new ArrayList<>();

        for (int i = 0; i < arr.length; i++) {
            if (min != arr[i]) {
                result.add(arr[i]);
            }
        }

        if (result.size() == 0) {
            return new int[]{-1};
        } else {
            return result.stream().mapToInt(i -> i).toArray();
        }
    }
}