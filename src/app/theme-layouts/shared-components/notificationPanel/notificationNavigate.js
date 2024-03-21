
function notificationNavigate(action) {
    switch (action) {
        case "ads-designed":
            return "requested-ad-design/list";

        case "ads-approved":
        case "partner_ads":
            return "advertisement/partner/list";

        case "printing_request":
            return "manage-printing/requests/list";

        case "wallet":
            return "wallet-history";

        case "reported_ads":
            return "reported-ad/list";

        case "chat_message":
            return "chat";

        case "payout":
            return "payout-requests/list";

        default:
            return "not-available"
    }
}

export default notificationNavigate