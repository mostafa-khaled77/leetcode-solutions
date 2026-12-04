/**
 * 1920. Build Array from Permutation
 * Link:https://leetcode.com/problems/build-array-from-permutation/
 * Idea: for each index i, read nums[i] and use it as an index, so ans[i] = nums[nums[i]].
 * Time: O(n)  Space: O(n)
 */
var buildArray = function(nums) {
    const ans = [];
    for(let i = 0; i< nums.length ; i++){
        ans[i] = nums[nums[i]]
    }
    return ans
};
