import { authRoles } from "src/app/auth";
import WalletView from "./list/WalletView";

const WalletConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: "",
            path: '/apps/wallet-history',
            element: <WalletView />
        }
    ]
}

export default WalletConfig