class Solution {
    public String solution(int n) {
        StringBuilder s = new StringBuilder();

        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) {
                s.append("수");
            } else {
                s.append("박");
            }
        }

        return s.toString();
    }
}