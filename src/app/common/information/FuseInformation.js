import { Box, Typography } from "@mui/material"
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';

function FuseInformation({ content }) {
    return (
        <Box className="mt-5 max-w-[600px] p-[10px] rounded-md bg-[aliceblue]">
            <Typography className="text-sm font-medium mb-5">
                <HelpOutlineIcon className="mr-2" /> Information
            </Typography>
            <Typography>
                {content}
            </Typography>
        </Box>
    )
}

export default FuseInformation