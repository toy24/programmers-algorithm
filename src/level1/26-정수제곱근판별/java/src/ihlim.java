class Solution {
    public long solution(long n) {
        double s = Math.sqrt(n);

        long answer = (s - (int) s > 0) ? -1 : (long) Math.pow(s + 1, 2);

        return answer;
    }
}