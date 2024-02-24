
function formattedTitle(value) {
    let title = ''

    if (value?.includes("_")) {
        title = value?.split("_")?.map(text => text?.charAt(0).toUpperCase() + text?.slice(1))?.join(" ")
    } else {
        title = value?.charAt(0)?.toUpperCase() + value?.slice(1)
    }

    if (title?.includes(".")) {
        const splitted = title?.split(".")
        return title = splitted?.[1]?.charAt(0)?.toUpperCase() + splitted?.[1]?.slice(1)
    } else if (title?.includes("[0]")) {
        const splitted = title?.split("[0]")
        return title = splitted?.[1]?.charAt(0)?.toUpperCase() + splitted?.[1]?.slice(1)
    }

    return title
}

export default formattedTitle