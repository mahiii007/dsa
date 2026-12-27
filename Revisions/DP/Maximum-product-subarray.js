/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let res = (maxValue = minValue = nums[0]);
  for (let i = 1; i < nums.length; i++) {
    let current = nums[i];
    let maxValueCopy = maxValue;
    maxValue = Math.max(maxValue * current, minValue * current, current);
    minValue = Math.min(maxValueCopy * current, current, minValue * current);
    res = Math.max(res, maxValue);
  }
  return res;
};
