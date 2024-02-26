import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    ADMINUSERS: "Admin Users",
    EDIT: "Edit",
    USER: "User",
    ...TabTranslation.en,
    ...FormFieldTranslation.en
};

export default locale;
