import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation"
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation"

const locale = {
    PAYOUTREQUESTS: "पेआउट अनुरोध",
    ACCEPT: "स्वीकार करें",
    REJECT: "अस्वीकार करें",
    UPDATEPAYOUT: "पेआउट अपडेट करें",
    ENTERREJECTIONREASON: "अस्वीकृति का कारण दर्ज करें",
    ACCEPTMSG: "स्वीकार करें संदेश",
    CANCEL: "रद्द करें",
    PLEASEWAIT: "कृपया प्रतीक्षा करें",
    YES: "हाँ",
    VIEWBANKDETAILS: "बैंक विवरण देखें",
    BANKDETAILS: "बैंक विवरण",
    CLOSE: "बंद करें",

    ...TabTranslation.hi,
    ...FormFieldTranslation.hi,
}

export default locale