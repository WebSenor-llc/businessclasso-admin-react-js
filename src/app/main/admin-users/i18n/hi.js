import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    ADMINUSERS: "ADMINUSERS",
    EDIT: "EDIT",
    USER: "USER",
    ...TabTranslation.hi,
    ...FormFieldTranslation.hi
};

export default locale;
