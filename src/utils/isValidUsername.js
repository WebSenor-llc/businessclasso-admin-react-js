const key_words = ['business', 'classo'];

function isValidUsername(string) {
    if (string?.toLowerCase()?.includes(key_words[0]) && string?.toLowerCase()?.includes(key_words[1])) {
        return false
    }
    return true
}

export default isValidUsername