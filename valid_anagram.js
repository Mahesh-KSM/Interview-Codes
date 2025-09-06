// Two strings are anagrams if they contain the same characters with the same frequency, but possibly in different orders.

/* 
    Example:

        "listen" and "silent" → ✅ Anagram

        "hello" and "bello" → ❌ Not an Anagram 
*/

/* 
    ## Method 1: Sorting

        If lengths differ → return false.

        Sort both strings.

        Compare sorted strings.

    ## Method 2: Frequency Counter (more efficient)

        If lengths differ → return false.

        Count characters in first string.

        Subtract counts using second string.

        If all counts are zero → return true.
*/


/*  ## psuedocode for Method 2: Frequency Counter

    function isAnagram(star1, str2):
        if length(star1) != length(str2):
            return false

        for each char in star1:
            increase freq[char] by 1

        for each char in str2 
            if char not in freq
                return false

            descrease freq[char] by 1

            if freq[char] < 0
                return false

        return true
*/


// using built-in sorting function 
function isAnagramBySorting(str1,str2){
    if(str1.length !== str2.length) return false;

    return str1.split("").sort().join("") === str2.split("").sort().join("");
}

console.log(isAnagramBySorting("Kasun","basun"));
console.log(isAnagramBySorting("kasun","sakun"));

// time complexity - O(n log n)
// space complexity - O(1)

function isAnagramByCounting(str1,str2){
    if(str1.length !== str2.length) return false;

    let freq = {};

    // count character in str1
    for(let i = 0; i< str1.length; i++){
        let char = str1[i];
        if(freq[char] === undefined) {
            freq[char] = 1;
        }else{
            freq[char] ++;
        }
    }

    // subtract character from star2
    for(let i =0; i< str2.length; i++){
        let char = str2[i];
        if(freq[char] === undefined || freq[char] === 0){
            return false; // char not found or too many in str2
        }
        else{
            freq[char]--;
        }
    }
    return true;
}

console.log(isAnagramByCounting("hey","bey"));
console.log(isAnagramByCounting("silent","listen"));
console.log(isAnagramByCounting("saKun","kasun"));

// time complexity - O(n)
// space complexity - O(k) k is number of unique characters