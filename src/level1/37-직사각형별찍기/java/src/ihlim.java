class Solution {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();

        for (int x = 0; x < b; x += 1) {
            StringBuilder str = new StringBuilder();

            for (int y = 0; y < a; y += 1) {
                str.append("*");
            }

            System.out.println(str);
        }
    }
}