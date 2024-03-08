import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    ADMINUSERS: 'व्यवस्थापक उपयोगकर्ता',
    EDIT: "संपादित करें",
    USER: "उपयोगकर्ता",
    ROLETYPE: "भूमिका प्रकार",
    ...TabTranslation.hi,
    ...FormFieldTranslation.hi
};

export default locale;
