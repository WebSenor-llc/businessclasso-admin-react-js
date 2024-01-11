import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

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
];

function ReportedReviewList() {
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
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <React.Fragment>
            <CommonListHeader 
              title={"Reported Reviews"} 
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

export default ReportedReviewList