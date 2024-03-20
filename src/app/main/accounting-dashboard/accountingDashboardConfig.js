import { authRoles } from "src/app/auth"
import AccountingDashboard from "./AccountingDashboard"

const AccountingDashboardConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: 'accounting_dashboard_read',
            path: '/apps/accountings-inventory/dashboard',
            element: <AccountingDashboard />
        }
    ]
}

export default AccountingDashboardConfig