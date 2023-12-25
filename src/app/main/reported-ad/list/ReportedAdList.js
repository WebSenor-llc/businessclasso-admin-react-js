import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { Create } from "@mui/icons-material";
import {
  AppBar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Toolbar,
  Typography,
} from "@mui/material";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import { useNavigate } from "react-router-dom";

const cols = [
  {
    id: "ads.campaign_name",
    align: "left",
    disablePadding: false,
    label: "Campaign Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "user.name",
    align: "left",
    disablePadding: false,
    label: "User Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "comment",
    align: "left",
    disablePadding: false,
    label: "Reason",
    sort: false,
    showInFilter: true,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: true,
  },
  // {
  //   id: "action",
  //   align: "left",
  //   disablePadding: false,
  //   label: "Action",
  //   sort: false,
  //   isAction: true,
  //   showInFilter: false,
  // },
];

function ReportedAdList() {
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [openStatusModal, setOpenStatusModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [modalData, setModalData] = useState(null);
const navigate=useNavigate();
  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function pageEditProps(rowData) {
    setModalData(rowData);
    setOpenStatusModal(true);
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleApproveReport = () => {
    setLoading(true);
    const _form = new FormData();
    _form.append("id", modalData?.id);
    _form.append("status", "Approved");

    apiService
      .updateReportedAd(_form)
      .then((res) => {
        if (res.data.code === 200) {
          setOpenStatusModal(false);
          store.dispatch(
            showMessage({
              message: "Report Approved Successfully",
              variant: "success",
            })
          );
        }
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => setLoading(false));
  };

  return (
    <React.Fragment>
      {/* <Dialog
        open={openStatusModal}
        onClose={() => setOpenStatusModal(false)}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              Approve Report
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <DialogContentText id="alert-dialog-slide-description">
            Are you sure you want to Approve?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            className="normal-case whitespace-no-wrap"
            variant="contained"
            onClick={() => setOpenStatusModal(false)}
            color="primary"
          >
            Close
          </Button>
          <Button
            onClick={handleApproveReport}
            className="normal-case whitespace-no-wrap"
            variant="contained"
            color="secondary"
            disabled={loading}
          >
            Approve
          </Button>
        </DialogActions>
      </Dialog> */}

      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <React.Fragment>
            <CommonListHeader 
              title={"Reported Advertisements"} 
              navigateBack={() => { navigate(-1) }}
              download={true}
              downloadData={tableData?.data?.data}
              columns={["ads.campaign_name", "user.name", "comment", "status"]}
              downloadPdf={true}
            />
          </React.Fragment>
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <div className="px-6">
              <ListTable
                propsFilter={true}
                isCheckbox={false}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"reported-ads"}
                editRoleAction={
                  <Create
                    id="edit"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageEditProps}
                  />
                }
                actionLength={2}
              />
            </div>
          )
        }
      />
    </React.Fragment>
  );
}

export default ReportedAdList;
