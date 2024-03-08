
function notificationNavigate(action) {
    switch (action) {
        case "ads-designed":
            return "requested-ad-design/list"
        case "ads-approved":
            return "advertisement/partner/list"
        case "printing_request":
            return "manage-printing/requests/list"
        default:
            return "not-available"
    }
}

export default notificationNavigate