import java.util.*;
class Solution {
    public static void solve() {
   Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();
        StringBuilder result = new StringBuilder();

        for (int i = 0; i < input.length(); i++) {
            char c = input.charAt(i);
            int count = 0;
            while (i < input.length() && input.charAt(i) == c) {
                count++;
                i++;
            }
            result.append(c);
            if (count > 1) {
                result.append(count);
            }
        }

        System.out.println(result);
    }
}


























