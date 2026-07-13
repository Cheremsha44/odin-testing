export function shift(string, code) {
    return string.split('').map(letter => {
        if((letter.charCodeAt() >= 65 && letter.charCodeAt() <= 90)){
            return String.fromCharCode(((letter.charCodeAt() - 65 + code) % 26) + 65)
        }
        if (letter.charCodeAt() >= 97 && letter.charCodeAt() <= 122) {
            return String.fromCharCode(((letter.charCodeAt() - 97 + code) % 26) + 97)
        }
        return letter
    }).join('');
}