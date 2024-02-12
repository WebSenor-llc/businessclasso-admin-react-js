import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CampaignIcon from '@mui/icons-material/Campaign';
import HistoryIcon from '@mui/icons-material/History';
import BrushIcon from '@mui/icons-material/Brush';

export const adv_dashboard_options = [
    {
        title: "Create Advertisement For Admin",
        path: '/apps/create-ad-for-admin/form',
        icon: <AddCircleOutlineIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Create Advertisement For Partner",
        path: '/apps/create-ad-for-partner/form',
        icon: <AddCircleOutlineIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Admin Advertisements",
        path: '/apps/advertisement/admin/list',
        icon: <CampaignIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Partner Advertisements",
        path: '/apps/advertisement/partner/list',
        icon: <CampaignIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "Requested Ads Design",
        path: '/apps/requested-ad-design/list',
        icon: <BrushIcon sx={{ fontSize: 30 }} />
    },
]