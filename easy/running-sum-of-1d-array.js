/**
 *  1480. Running Sum of 1d Array  (Easy)
 *  https://leetcode.com/problems/running-sum-of-1d-array/
 *  Approach: one pass with a running total.
 *  Time:  O(n)   Space: O(n)
 */
const nums = [1, 2, 3, 4];
var runningSum = function (nums) {
  const n = nums.length;
  let sum = 0;
  let ans = new Array(n)
  for (let i = 0; i < n; i++) {
    sum += nums[i];
    ans[i] = sum;
  }
  return ans;
};

console.log(runningSum(nums));
