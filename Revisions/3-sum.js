/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    nums = nums.sort((a, b) => a-b);
    let res = [];
    for(let i = 0; i< nums.length; i++) {
        if(nums[i] !== nums[i-1]) {
            twoSum(nums, i, res)
        }
    }
    return res;
};

var twoSum = function(arr, targetIndex, ans) {

    let i = targetIndex+1;
    let j = arr.length - 1;

    while(i < j) {
        const val = arr[i] + arr[j] + arr[targetIndex];

        if(val > 0) {
            --j;
        } else if(val < 0)  {
            ++i;
        } else  {
            ans.push([arr[i], arr[j], arr[targetIndex]]);
            ++i;
            --j;
            while(i< j && arr[i] === arr[i-1]) {
                ++i
            }
        }
    }

}
