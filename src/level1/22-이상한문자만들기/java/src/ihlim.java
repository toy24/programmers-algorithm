class Solution {
    public String solution(String s) {
        char[] words = s.toCharArray();
        int wordIndex = 0;

        for (int i = 0; i < words.length; i++) {
            char alphabet = words[i];

            if (alphabet == ' ') {
                wordIndex = 0;
                continue;
            }

            if (wordIndex % 2 == 0) {
                if (alphabet >= 97 && alphabet <= 122) {
                    words[i] -= 32;
                }
            } else {
                if (alphabet >= 65 && alphabet <= 90) {
                    words[i] += 32;
                }
            }

            wordIndex++;
        }

        return String.valueOf(words);
    }
}