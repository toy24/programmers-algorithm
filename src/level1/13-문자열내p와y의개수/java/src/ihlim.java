class Solution {
    boolean solution(String s) {
        int yCount = 0;
        int pCount = 0;
        char[] c = s.toLowerCase().toCharArray();

        for (char value : c) {
            if (value == 'p') {
                pCount += 1;
            } else if (value == 'y') {
                yCount += 1;
            }
        }

        return pCount == yCount;
    }
}