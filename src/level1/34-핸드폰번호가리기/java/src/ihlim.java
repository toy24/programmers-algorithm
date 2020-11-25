class Solution {
    public String solution(String phone_number) {
        String answer = "";
        char[] phoneArr = phone_number.toCharArray();

        for (int i = 0; i < phoneArr.length - 4; i += 1) {
            phoneArr[i] = '*';
        }

        return String.valueOf(phoneArr);
    }
}