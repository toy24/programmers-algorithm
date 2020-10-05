class Solution {
    public String solution(String s) {
        String answer = "";
        int length = s.length();
        int repeatNum = (length % 2 == 0) ? 2 : 1;
        int startIdx = (repeatNum == 2) ? length / 2 - 1 : length / 2;

        answer = s.substring(startIdx, startIdx + repeatNum);

        return answer;
    }
}