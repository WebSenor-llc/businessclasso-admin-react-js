import BalanceSheet from "./balance-sheet/BalanceSheet"
import ProfitAndLoss from "./profit-and-loss/ProfitAndLoss"
import ProfitAndLossDetails from "./profit-and-loss/details/ProfitAndLossDetails"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "financial", en)
i18n.addResourceBundle("tr", "financial", hi)

const FinancialStatementConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: 'accounting_balance_sheet_read',
            path: '/apps/financial-statements/balance-sheet',
            kyc_need: true,
            element: <BalanceSheet />
        },
        {
            permission: 'accounting_profit_and_loss_read',
            path: '/apps/financial-statements/profit-and-loss',
            kyc_need: true,
            element: <ProfitAndLoss />
        },
        {
            permission: 'accounting_profit_and_loss_read',
            path: '/apps/financial-statements/profit-and-loss/:ledger_type',
            kyc_need: true,
            element: <ProfitAndLossDetails />
        }
    ]
}

export default FinancialStatementConfig