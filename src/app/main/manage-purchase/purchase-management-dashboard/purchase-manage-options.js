import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';

export const purchase_manage_options = [
    {
        title: 'Purchase List',
        path: '/apps/manage-purchase/list',
        icon: <ShoppingCartIcon />
    },
    {
        title: 'Purchase Return',
        path: '/apps/purchase-return/list',
        icon: <AssignmentReturnIcon />
    },
]