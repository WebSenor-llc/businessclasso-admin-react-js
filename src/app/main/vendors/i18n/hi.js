import FormFieldTranslation from "src/app/common/common-transaltion/FormFieldTranslation";
import TabTranslation from "src/app/common/common-transaltion/tabs/TabTranslation";

const locale = {
    PARTNERS: 'भागीदार',
    PARTNER: "भागीदार",
    EDIT: "संपादित करें",
    VIEW: "देखें",
    ...TabTranslation.hi,
    ...FormFieldTranslation.hi
};

export default locale;
