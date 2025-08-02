userA = [[9, 11], [13, 15], [18, 20]];
userB = [[10, 12], [14, 16], [17, 18]];
function mergeSchedules(userA, userB) {
    const allIntervals = [...userA, ...userB];
    allIntervals.sort((a, b) => a[0] - b[0]);

    const merged = [];

    for (let i = 0; i < allIntervals.length; i++) {
        const current = allIntervals[i];

        if (merged.length === 0 || merged[merged.length - 1][1] < current[0]) {
            merged.push(current);
        } else {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], current[1]);
        }
    }
   return merged;
}
console.log(mergeSchedules(userA, userB));

