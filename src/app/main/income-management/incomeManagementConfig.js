import IncomeManagement from "./IncomeManagement"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-income", en)
i18n.addResourceBundle("tr", "manage-income", hi)

const IncomeManagementConfig = {
    settings: {
        layout: {
          config: {},
        },
      },
    
      routes: [
        {
          permission: 'accounting_manage_income',
          path: "/apps/manage-income",
          kyc_need: true,
          element: <IncomeManagement />,
        },
      ],
}

export default IncomeManagementConfig