class Solution {
    public int[] solution(int n, int m) {
        int[] answer = new int[2];
        int temp = 1;
        int big = Math.max(n, m);
        int small = Math.min(n, m);
        int gcd = small * big;

        while (temp != 0) {
            temp = big % small;
            big = small;
            small = temp;
        }

        answer[0] = big;
        answer[1] = gcd / big;

        return answer;
    }
}