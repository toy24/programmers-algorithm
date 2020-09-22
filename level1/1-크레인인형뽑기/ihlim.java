import java.util.*;

class Solution {
    public int solution(int[][] board, int[] moves) {
        int answer = 0;

        int length = board[0].length;
        List<Integer> stack = new ArrayList<>();

        for (int line : moves) {
            int lineNumber = line - 1;

            for (int x = 0; x < length; x++) {
                int doll = board[x][lineNumber];

                if (doll != 0) {
                    board[x][lineNumber] = 0;

                    if (stack.size() == 0) {
                        stack.add(doll);
                    } else {
                        int previousDoll = stack.get(stack.size() - 1);

                        if (previousDoll == doll) {
                            stack.remove(stack.size() - 1);
                            answer += 2;
                        } else {
                            stack.add(doll);
                        }
                    }

                    break;
                }
            }
        }

        return answer;
    }
}