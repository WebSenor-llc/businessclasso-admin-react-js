import { Box, Typography } from "@mui/material"
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import i18n from "src/i18n";
import en from "../i18n/en"
import hi from "../i18n/hi"
import { useTranslation } from "react-i18next";

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

function FuseInformation({ content }) {
    const { t } = useTranslation("common")

    return (
        <Box className="mt-5 max-w-[600px] p-[10px] rounded-md bg-[aliceblue]">
            <Typography className="text-sm font-medium mb-5">
                <HelpOutlineIcon className="mr-2" /> {t("INFORMATION")}
            </Typography>
            <Typography>
                {content}
            </Typography>
        </Box>
    )
}

export default FuseInformation