class Solution {
    public int solution(int n) {
        int answer = 0;
        int next = n;

        while (next > 0) {
            answer += next % 10;
            next = next / 10;
        }

        return answer;
    }
}