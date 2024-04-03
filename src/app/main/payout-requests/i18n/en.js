import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation"
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation"

const locale = {
    PAYOUTREQUESTS: "Payout Requests",
    ACCEPT: "Accept",
    REJECT: "Reject",
    UPDATEPAYOUT: "Update Payout Request",
    ENTERREJECTIONREASON: "Please Enter Rejection Reason",
    ACCEPTMSG: "Are you sure you want to Accept this payout request?",
    CANCEL: 'Cancel',
    PLEASEWAIT: "Please wait",
    YES: "Yes",
    VIEWBANKDETAILS: "View Bank Details",
    BANKDETAILS: "Bank Details",
    CLOSE: "Close",

    ...TabTranslation.en,
    ...FormFieldTranslation.en,
}

export default locale