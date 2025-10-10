import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import ShoppingBasketOutlinedIcon from '@mui/icons-material/ShoppingBasketOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import GroupAddOutlinedIcon from '@mui/icons-material/GroupAddOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import LocalMallOutlinedIcon from '@mui/icons-material/LocalMallOutlined';
import AssignmentReturnOutlinedIcon from '@mui/icons-material/AssignmentReturnOutlined';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import LoyaltyOutlinedIcon from '@mui/icons-material/LoyaltyOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import ShowChartOutlinedIcon from '@mui/icons-material/ShowChartOutlined';
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined';
import AddchartOutlinedIcon from '@mui/icons-material/AddchartOutlined';
import BalanceOutlinedIcon from '@mui/icons-material/BalanceOutlined';
import CrisisAlertOutlinedIcon from '@mui/icons-material/CrisisAlertOutlined';
import MonetizationOnOutlinedIcon from '@mui/icons-material/MonetizationOnOutlined';
import SouthAmericaOutlinedIcon from '@mui/icons-material/SouthAmericaOutlined';
import InventoryOutlinedIcon from '@mui/icons-material/InventoryOutlined';
import MiscellaneousServicesOutlinedIcon from '@mui/icons-material/MiscellaneousServicesOutlined';

export const accounting_quickpanel_options = [
    {
        permission: '',
        title: "OPENINGBALANCE",
        path: '/apps/opening-balance/form',
        icon: <PaymentsOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PRODUCTCATEGORY",
        path: '/apps/product-category/list',
        icon: <CategoryOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PRODUCTS",
        path: '/apps/products/list',
        icon: <ShoppingBasketOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "SERVICECATEGORIES",
        path: '/apps/service-category/list',
        icon: <CategoryOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "SERVICES",
        path: '/apps/services/list',
        icon: <MiscellaneousServicesOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MYSUPPLIERS",
        path: '/apps/my-supplier/list',
        icon: <PeopleAltOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MYCUSTOMERS",
        path: '/apps/my-customers/list',
        icon: <GroupAddOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "ADDPURCHASE",
        path: '/apps/manage-purchase/form',
        icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PURCHASELIST",
        path: '/apps/manage-purchase/list',
        icon: <LocalMallOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PURCHASERETURNLIST",
        path: '/apps/purchase-return/list',
        icon: <AssignmentReturnOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "Add Sale",
        path: '/apps/quick-sale/form',
        icon: <SellOutlinedIcon sx={{ fontSize: 30 }} />
    },
    // {
    //     permission: '',
    //     title: "ACCOUNTINGSELL",
    //     path: '/apps/vendor-to-vendor-sale/form',
    //     icon: <LoyaltyOutlinedIcon sx={{ fontSize: 30 }} />
    // },
    {
        permission: '',
        title: "SELLRETURNLIST",
        path: '/apps/sale-return/list',
        icon: <LoyaltyOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PURCHASECREDIT",
        path: '/apps/credit-management/purchase/list',
        icon: <CreditCardOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "SELLCREDIT",
        path: '/apps/credit-management/sale/list',
        icon: <CreditCardOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "STOCKTRANSFER",
        path: '/apps/stock-transfer/form',
        icon: <ShowChartOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MYASSETS",
        path: '/apps/my-assets/list',
        icon: <AssessmentOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "PROFITANDLOSSREPORT",
        path: '/apps/financial-statements/profit-and-loss',
        icon: <AddchartOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "BALANCESHEET",
        path: '/apps/financial-statements/balance-sheet',
        icon: <BalanceOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "CREATESELLREQUESTS",
        path: '/apps/upload-qr/form',
        icon: <CrisisAlertOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MANAGEEXPENSES",
        path: '/apps/manage-expenses',
        icon: <ShowChartOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MANAGEINCOME",
        path: '/apps/manage-income',
        icon: <MonetizationOnOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MANAGECAPITAL",
        path: '/apps/capital-management/list',
        icon: <SouthAmericaOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        permission: '',
        title: "MANAGELIABILITY",
        path: '/apps/liability-management/list',
        icon: <InventoryOutlinedIcon sx={{ fontSize: 30 }} />
    },
]