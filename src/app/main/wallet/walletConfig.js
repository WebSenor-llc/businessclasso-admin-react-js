import { authRoles } from "src/app/auth";
import WalletView from "./list/WalletView";
import en from "./i18n/en"
import hi from "./i18n/hi"
import i18next from "i18next"

i18next.addResourceBundle("en", "wallet", en)
i18next.addResourceBundle("tr", "wallet", hi)

const WalletConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: "sidebar_wallet_management",
            path: '/apps/wallet-history',
            element: <WalletView />
        }
    ]
}

export default WalletConfig