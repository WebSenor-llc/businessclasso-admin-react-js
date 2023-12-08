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

export const accounting_quickpanel_options = [
    {
        title: 'Opening Balance',
        path: '/apps/opening-balance/form',
        icon: <PaymentsOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'Product Category',
        path: '/apps/product-category/list',
        icon: <CategoryOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'Products',
        path: '/apps/products/list',
        icon: <ShoppingBasketOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'My Suppliers',
        path: '/apps/my-supplier/list',
        icon: <PeopleAltOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'My Customers',
        path: '/apps/my-customers/list',
        icon: <GroupAddOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'Add Purchase',
        path: '/apps/manage-purchase/form',
        icon: <ShoppingBagOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'Purchase List',
        path: '/apps/manage-purchase/list',
        icon: <LocalMallOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: 'Purchase Return List',
        path: '/apps/purchase-return/list',
        icon: <AssignmentReturnOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Quick Sell",
        path: '/apps/quick-sale/form',
        icon: <SellOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Accounting Sell",
        path: '/apps/vendor-to-vendor-sale/form',
        icon: <LoyaltyOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Sell Return List",
        path: '/apps/sale-return/list',
        icon: <LoyaltyOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Purchase Credit",
        path: '/apps/credit-management/purchase/list',
        icon: <CreditCardOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Sell Credit",
        path: '/apps/credit-management/sale/list',
        icon: <CreditCardOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "My Assets",
        path: '/apps/my-assets/list',
        icon: <AssessmentOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Profit & Loss Report",
        path: '/apps/financial-statements/profit-and-loss',
        icon: <AddchartOutlinedIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Balance Sheet",
        path: '/apps/financial-statements/balance-sheet',
        icon: <BalanceOutlinedIcon sx={{ fontSize: 30 }} />
    },
]