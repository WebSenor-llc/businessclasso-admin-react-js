import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: true,
    showBusinessName: true,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
    sort: false,
    showInFilter: false,
  },
  {
    id: "action",
    align: "left",
    disablePadding: false,
    label: "Action",
    sort: false,
    isAction: true,
    showInFilter: false,
  },
];

function MetaSuggestionList() {
  const { t } = useTranslation("meta-category");
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const clickOnAcceptReject = (rowData, type) => {
    console.log(rowData, type);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={t("METACATEGORYSUGGESTIONS")}
          action={"/apps/meta-category/form"}
          metaCategoryForm
          navigateBack={() => {
            navigate(-1);
          }}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["name", "type", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        <ListTable
          propsFilter={true}
          isCheckbox={false}
          cols={cols}
          isCategories={true}
          onGetTableData={onGetTableData}
          resource={"meta-suggestions-list"}
          editRoleAction={
            <Button
              size="small"
              color="secondary"
              variant="contained"
              onGetProps={(v) => clickOnAcceptReject(v, "accept")}
            >
              {t("accept")}
            </Button>
          }
          viewRowData={
            <Button
              size="small"
              onGetProps={(v) => clickOnAcceptReject(v, "reject")}
              style={{ background: "#134697" }}
              className="text-white rounded-md"
            >
              {t("reject")}
            </Button>
          }
        />
      }
    />
  );
}

export default MetaSuggestionList;
