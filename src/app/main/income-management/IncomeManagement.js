import FusePageSimple from "@fuse/core/FusePageSimple";
import { Box, Tab, Tabs } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useNavigate } from "react-router-dom";
import OtherIncomeList from "./tabs/other-income/list/OtherIncomeList";
import OtherIncomeCategoryList from "./tabs/other-income-category/list/OtherIncomeCategory";
import { useTranslation } from "react-i18next";

const Root = styled(FusePageSimple)(({ theme }) => ({
    "& .FusePageSimple-header": {
        backgroundColor: theme.palette.background.paper,
        boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
    },
}));

function IncomeManagement() {
    const { t } = useTranslation("manage-income")
    const navigate = useNavigate()
    const [tabValue, setTabValue] = useState(0);

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    return (
        <Root
            header={<CommonListHeader title={t("INCOMEMANAGEMENT")} navigateBack={() => navigate(-1)} helpVideoType={"expense_income_management"} />}
            content={
                <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
                    <Tabs
                        value={tabValue}
                        onChange={handleChangeTab}
                        indicatorColor="secondary"
                        textColor="inherit"
                        variant="scrollable"
                        scrollButtons={false}
                        className="w-full px-24 -mx-4 min-h-40"
                        classes={{
                            indicator: "flex justify-center bg-transparent w-full h-full",
                        }}
                        TabIndicatorProps={{
                            children: (
                                <Box
                                    sx={{ bgcolor: "text.disabled" }}
                                    className="w-full h-full rounded-full opacity-20"
                                />
                            ),
                        }}
                    >
                        <Tab
                            className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                            disableRipple
                            label={t("ALLOTHERINCOME")}
                        />
                        <Tab
                            className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                            disableRipple
                            label={t("OTHERINCOMECATEGORY")}
                        />
                    </Tabs>

                    <div className="p-24">
                        {tabValue == 0 && <OtherIncomeList t={t} />}
                        {tabValue == 1 && <OtherIncomeCategoryList t={t} />}
                    </div>
                </div>
            }
        />
    )
}

export default IncomeManagement