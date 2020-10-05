class Solution {
    public String solution(int a, int b) {
        String answer = "";
        String[] daysOfWeek = {"FRI", "SAT", "SUN", "MON", "TUE", "WED", "THU"};
        int[] days = {31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        int sumOfDays = b;

        for (int i = 0; i < a - 1; i++) {
            sumOfDays += days[i];
        }

        answer = daysOfWeek[(sumOfDays - 1) % 7];

        return answer;
    }
}