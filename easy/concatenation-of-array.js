/**
 * 1929     : Concatenation of Array
 * Approach : copy nums[i] to i and i + n
 * Link     : https://leetcode.com/problems/concatenation-of-array/
 * Time     : O(n)
 * Space    : O(n)
 */

var getConcatenation = function (nums) {
  const n = nums.length;
  const ans = new Array(2 * n);
  for (let i = 0; i < n; i++) {
    ans[i] = nums[i];
    ans[i + n] = nums[i];
  }
  return ans;
};
