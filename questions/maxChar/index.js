/** Given a string, find the character that is used the 
 * maximum number of times.
 *
 * @example
 * maxCharacter('aabbbccd') === 'b'
 * maxCharacter('foo 111123') === '1'
 */

const maxCharacter = (str) => {
    const map = {};

    for (let char of str) {
        map[char] = (map[char] || 0) + 1;
    }

    let max = 0;
    let maxChar = "";

    for (let char in map) {
        if (map[char] > max) {
            max = map[char];
            maxChar = char;
        }
    }

    return maxChar;
};

module.exports = maxCharacter;
