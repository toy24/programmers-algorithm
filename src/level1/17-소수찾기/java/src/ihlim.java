class Solution {
    public int solution(int n) {
        int answer = 0;

        for (int i = 2; i <= n; i++) {
            boolean isOk = true;

            for (int j = 2; j <= Math.sqrt(i); j++) {
                if (i % j == 0) {
                    isOk = false;
                    break;
                }
            }

            answer += isOk ? 1 : 0;
        }

        return answer;
    }
}