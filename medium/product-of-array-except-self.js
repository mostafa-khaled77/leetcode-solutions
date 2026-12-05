/**
 * 238. Product of Array Except Self
 * https://leetcode.com/problems/product-of-array-except-self
 * Approach : left product * right product
 * Time: O(n)  Space: O(1)
 */
const nums = [1, 2, 3, 4];
var productExceptSelf = function (nums) {
  const n = nums.length;
  let left = 1;
  let ans = new Array(n);
  for (let i = 0; i < n; i++) {
    ans[i] = left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) {
    ans[i] *= right;
    right *= nums[i];
  }
  return ans;
};
console.log(productExceptSelf(nums));
