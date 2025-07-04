import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

const cols = [
  {
    id: "images[0]image_src",
    align: "left",
    disablePadding: false,
    label: "Image",
    sort: false,
    showInFilter: false,
    vendorStore: true,
    isImageSrc: true,
  },
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: false,
  },
  {
    id: "category.name",
    align: "left",
    disablePadding: false,
    label: "Category",
    sort: false,
    showInFilter: false,
  },
  {
    id: "short_name",
    align: "left",
    disablePadding: false,
    label: "Additional Info",
    sort: false,
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: false,
  },
  {
    id: "barcode_no",
    align: "left",
    disablePadding: false,
    label: "Barcode No.",
    sort: false,
    showInFilter: false,
  },
  {
    id: "hsn_code",
    align: "left",
    disablePadding: false,
    label: "HSN / SAC code",
    sort: false,
    showInFilter: false,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: false,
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

const GlobalProductService = () => {
  const { t } = useTranslation("global-management");
  const navigate = useNavigate();
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [loading, setloading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false);
  const [tabValue, setTabValue] = useState(0);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const clickOnAcceptReject = (rowData, type) => {
    setModalData({ type, id: rowData?.id });
    setShowModal(true);
  };

  const changeStatus = async () => {
    setloading(true);
    try {
      const payload = new FormData();
      payload.append("id", modalData?.id);
      payload.append("status", "Approved");
      payload.append("type", "Product");
      payload.append("_method", "PUT");
      const response = await apiService.updateGlobalData(
        modalData?.id,
        payload
      );
      if (response?.code == 200) {
        setRefreshTable(true);
        setShowModal(false);
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  const handleEdit = (rowData) => {
    navigate(`/apps/product/form/${rowData?.id}#isGlobal`);
  };

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <CommonListHeader
            visibleButton={true}
            navigateBack={() => navigate(-1)}
            action={"/apps/product/form#isGlobal"}
            title={`${t("global")} ${t("productservice")} ${t("management")}`}
          />
        }
        content={
          <>
            <Tabs
              value={tabValue}
              onChange={handleChangeTab}
              indicatorColor="secondary"
              textColor="secondary"
              variant="scrollable"
              scrollButtons="auto"
              classes={{ root: "w-full h-64 border-b-1" }}
            >
              <Tab className="h-64" label={t("approved")} />
              <Tab className="h-64" label={t("unapproved")} />
            </Tabs>

            <ListTable
              propsFilter={true}
              isCheckbox={false}
              cols={cols}
              isCategories={true}
              onGetTableData={onGetTableData}
              resource={`master-product?list_type=product&status=${
                tabValue === 0 ? "Approved" : "Unapproved"
              }`}
              isRefresh={refreshTable}
              resetRefresh={setRefreshTable}
              deleteRowDataAction={
                  <Button
                    size="small"
                    color="secondary"
                    variant="contained"
                    onGetProps={handleEdit}
                  >
                    {t("edit")}
                  </Button>
              }
              editRoleAction={
                tabValue === 1 ? (
                  <Button
                    size="small"
                    color="success"
                    variant="contained"
                    onGetProps={(v) => clickOnAcceptReject(v, "accept")}
                  >
                    {t("accept")}
                  </Button>
                ) : null
              }
            />
          </>
        }
      />

      {showModal && (
        <ConfirmationModal
          disable={loading}
          show={showModal}
          setShow={setShowModal}
          onSubmit={changeStatus}
          title={`${t("global")} ${t("productservice")} ${t("management")}`}
          message={
            modalData?.type == "reject" ? t("rejectmsg") : t("acceptproductmsg")
          }
        />
      )}
    </React.Fragment>
  );
};

export default GlobalProductService;
