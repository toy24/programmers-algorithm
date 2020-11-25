class Solution {
    public boolean solution(int x) {
        boolean answer = true;
        char[] numberUnits = String.valueOf(x).toCharArray();
        int sum = 0;

        for (char numberUnit : numberUnits) {
            sum += numberUnit - 48;
        }

        return x % sum == 0;
    }
}