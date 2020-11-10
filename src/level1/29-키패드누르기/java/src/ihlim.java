
class Solution {
    public String solution(int[] numbers, String hand) {
        StringBuilder answer = new StringBuilder();
        int[][] phone = {{3, 1},
                {0, 0}, {0, 1}, {0, 2},
                {1, 0}, {1, 1}, {1, 2},
                {2, 0}, {2, 1}, {2, 2},
                {3, 0}, {3, 2}}; // *, #
        int left = 10;
        int right = 11;

        for (int number : numbers) {
            if (number % 3 == 1) {
                answer.append("L");
                left = number;
            } else if (number % 3 == 0 && number != 0) {
                answer.append("R");
                right = number;
            } else {
                int[] phoneNumberPos = phone[number];
                int leftDiff = Math.abs(phone[left][0] - phoneNumberPos[0]) + Math.abs(phone[left][1] - phoneNumberPos[1]);
                int rightDiff = Math.abs(phone[right][0] - phoneNumberPos[0]) + Math.abs(phone[right][1] - phoneNumberPos[1]);

                if (rightDiff > leftDiff) {
                    answer.append("L");
                    left = number;
                } else if (leftDiff > rightDiff) {
                    answer.append("R");
                    right = number;
                } else {
                    if (hand.equals("left")) {
                        answer.append("L");
                        left = number;
                    } else {
                        answer.append("R");
                        right = number;
                    }
                }
            }
        }

        return answer.toString();
    }
}