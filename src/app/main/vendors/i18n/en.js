import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    PARTNERS: "Partners",
    PARTNER: "Partner",
    EDIT: "Edit",
    VIEW: "View",
    ...TabTranslation.en,
    ...FormFieldTranslation.en
};

export default locale;
