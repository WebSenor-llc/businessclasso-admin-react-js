import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation"
import InvoiceTranslation from "src/app/common/common-transaltion/InvoiceTranslation"

const locale = {
    ALLTRANSACTIONS: "सभी लेन-देन",
    VIEWDETAILS: "विवरण देखें",
    DETAILS: "विवरण",
    ITEMS: "आइटम",
    NOTES: "टिप्पणियाँ",

    ...InvoiceTranslation.hi,
    ...FormFieldTranslation.hi,
}

export default locale