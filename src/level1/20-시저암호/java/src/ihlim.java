class Solution {
    public String solution(String s, int n) {
        char[] cArray = s.toCharArray();

        for (int i = 0; i < cArray.length; i++) {
            int c = cArray[i];
            int start = 65;

            if (c == ' ') {
                continue;
            }

            if (97 <= c && c <= 122) {
                start = 97;
            }

            int plus = (c - start + n) % 26;
            int over = ((c - start + n) / 26 > 1) ? -1 : 0;

            cArray[i] = (char) (start + plus + over);
        }

        return new String(cArray);
    }
}