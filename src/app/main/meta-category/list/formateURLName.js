
function formateURLName(name) {
    const splitted = name?.split("/")
    let updated = ''
    splitted?.forEach(el => {
        updated += `${el} `
    })
    return updated
}

export default formateURLName