import BalanceSheet from "./balance-sheet/BalanceSheet"
import ProfitAndLoss from "./profit-and-loss/ProfitAndLoss"

const FinancialStatementConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/financial-statements/balance-sheet',
            element: <BalanceSheet />
        },
        {
            permission: '',
            path: '/apps/financial-statements/profit-and-loss',
            element: <ProfitAndLoss />
        },
    ]
}

export default FinancialStatementConfig