import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation"
import InvoiceTranslation from "src/app/common/common-transaltion/InvoiceTranslation"

const locale = {
    ALLTRANSACTIONS: "All Transactions",
    VIEWDETAILS: "View Details",
    DETAILS: "Details",
    ITEMS: "ITEMS",
    NOTES: "NOTES",

    ...InvoiceTranslation.en,
    ...FormFieldTranslation.en,
}

export default locale