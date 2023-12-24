import IncomeManagement from "./IncomeManagement"

const IncomeManagementConfig = {
    settings: {
        layout: {
          config: {},
        },
      },
    
      routes: [
        {
          permission: '',
          path: "/apps/manage-income",
          element: <IncomeManagement />,
        },
      ],
}

export default IncomeManagementConfig