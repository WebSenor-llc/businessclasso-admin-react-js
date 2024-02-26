import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CampaignIcon from '@mui/icons-material/Campaign';
import BrushIcon from '@mui/icons-material/Brush';

export const adv_dashboard_options = [
    {
        title: "CREATEADFORADMIN",
        path: '/apps/create-ad-for-admin/form',
        icon: <AddCircleOutlineIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "CREATEADFORVENDOR",
        path: '/apps/create-ad-for-partner/form',
        icon: <AddCircleOutlineIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "ADMINADVERTISEMENTS",
        path: '/apps/advertisement/admin/list',
        icon: <CampaignIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "PARTNERADVERTISEMENTS",
        path: '/apps/advertisement/partner/list',
        icon: <CampaignIcon sx={{ fontSize: 30 }} />
    },
    {
        title: "REQUESTADSDESIGN",
        path: '/apps/requested-ad-design/list',
        icon: <BrushIcon sx={{ fontSize: 30 }} />
    },
]