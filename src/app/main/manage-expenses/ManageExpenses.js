import FusePageSimple from "@fuse/core/FusePageSimple";
import { Box, Tab, Tabs } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ExpensesCategoryList from "./tabs/expenses-category/list/ExpensesCategoryList";
import ExpensesList from "./tabs/expenses/list/ExpensesList";
import { useNavigate } from "react-router-dom";
import store from "app/store/index";
import { useTranslation } from "react-i18next";
import Categories from "./tabs/categories/Categories";
import Report from "./tabs/report/Report";

const Root = styled(FusePageSimple)(({ theme }) => ({
  "& .FusePageSimple-header": {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function ManageExpenses() {
  const { t } = useTranslation("manage-expense");
  const navigate = useNavigate();
  const { user } = store.getState();
  const [tabValue, setTabValue] = useState(0);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  return (
    <Root
      header={
        <CommonListHeader
          title={t("MANAGEEXPENSES")}
          navigateBack={() => navigate(-1)}
        />
      }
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
              label={t("category")}
            />
            <Tab
              className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
              disableRipple
              label={t("transactions")}
            />
            <Tab
              className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
              disableRipple
              label={t("categories")}
            />
            <Tab
              className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
              disableRipple
              label={t("report")}
            />
          </Tabs>

          <div className="p-24">
            {tabValue == 0 && <ExpensesCategoryList t={t} user={user} />}
            {tabValue == 1 && <ExpensesList t={t} user={user} />}
            {tabValue == 2 && <Categories t={t} user={user} />}
            {tabValue == 3 && <Report user={user} />}
          </div>
        </div>
      }
    />
  );
}

export default ManageExpenses;
