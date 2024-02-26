import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    CUSTOMER: "CUSTOMER",
    EDIT: "EDIT",
    VIEW: "VIEW",
    ...TabTranslation.hi,
    ...FormFieldTranslation.hi,
};

export default locale;
