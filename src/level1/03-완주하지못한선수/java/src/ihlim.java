import java.util.*;

class Solution {
    public String solution(String[] participant, String[] completion) {
        String answer = "";
        Map<String, Integer> completionMap = new HashMap<>();

        for (String s : completion) {
            completionMap.put(s, completionMap.getOrDefault(s, 0) + 1);
        }

        for (String s : participant) {
            Integer num = completionMap.getOrDefault(s, 0);
            completionMap.put(s, num - 1);

            if (num <= 0) {
                answer = s;
                break;
            }
        }

        return answer;
    }
}