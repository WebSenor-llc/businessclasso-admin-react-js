
function handleKeyPress(event) {
    if (event?.key === '-' || event?.key === 'e' || event?.key === 'E') {
        event?.preventDefault();
    }
}

const numberInputProps = {
    inputProps: {
        min: 0,
        inputMode: 'numeric',
    },
    onKeyPress: handleKeyPress,
}

export default numberInputProps