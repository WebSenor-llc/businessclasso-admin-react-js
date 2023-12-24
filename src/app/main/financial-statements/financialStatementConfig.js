import BalanceSheet from "./balance-sheet/BalanceSheet"
import ProfitAndLoss from "./profit-and-loss/ProfitAndLoss"
import ProfitAndLossDetails from "./profit-and-loss/details/ProfitAndLossDetails"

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
        {
            permission: '',
            path: '/apps/financial-statements/profit-and-loss/:ledger_type',
            element: <ProfitAndLossDetails />
        }
    ]
}

export default FinancialStatementConfig