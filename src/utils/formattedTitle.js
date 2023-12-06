
function formattedTitle(value) {
    let title = ''
    if (value?.includes("_")) {
        title = value?.split("_")?.map(text => text?.charAt(0).toUpperCase() + text?.slice(1))?.join(" ")
    } else {
        title = value?.charAt(0)?.toUpperCase() + value?.slice(1)
    }
    return title
}

export default formattedTitle