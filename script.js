function longestProductiveStreak(days, k) {
    let start = 0
    let maxLength = 0;
    let zerocount = 0;

    for (let i = 0; i < days.length; i++) {
        if (days[i] == 0) {
            zerocount++
        }
        while (zerocount > k) {
            if (days[start] === 0) {
                zerocount--;
            }
            start++
        }
        maxLength = Math.max(maxLength, i - start + 1)
    }
    return maxLength;


}

days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0]
k = 2
console.log(longestProductiveStreak(days, k)) 
