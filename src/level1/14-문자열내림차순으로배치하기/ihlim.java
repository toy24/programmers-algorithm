import java.util.*;
import java.util.stream.Collectors;
import java.util.stream.Stream;

class Solution {
    public String solution(String s) {
        return Stream.of(s.split("")).sorted((o1, o2) -> o2.charAt(0) - o1.charAt(0)).collect(Collectors.joining());
    }
}