/**
 *  1470. Shuffle the Array (Easy)
 *  https://leetcode.com/problems/shuffle-the-array/
 *  Approach: Given the array nums consisting of 2n elements in the form [x1,x2,...,xn,y1,y2,...,yn].
 *  Time:  O(n)   Space: O(n)
 */

const nums = [2, 5, 1, 3, 4, 7];
const n = 3;
var shuffle = function (nums, n) {
  let ans = new Array(2 * n).fill(1);
  for (let i = 0; i < n; i++) {
    ans[i * 2] = nums[i];
    ans[i * 2 + 1] = nums[i + n];
  }
  return ans;
};
console.log(shuffle(nums, n));
