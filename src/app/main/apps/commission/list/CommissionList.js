import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';
import { useSelector } from 'react-redux';
import hasActionPermission from 'src/utils/hasActionPermission';

const cols = [
  {
    id: 'user.name',
    align: 'left',
    disablePadding: false,
    label: 'Customer Name',
    sort: false,
    showInFilter: true,
    showInExcel: true

  },
  /*  {
    id: 'action_type',
    align: 'left',
    disablePadding: false,
    label: 'Type',
    sort: false,
    showInFilter: true,
    showInExcel: true
  }, */
  {
    id: 'amount',
    align: 'left',
    disablePadding: false,
    label: 'Amount',
    sort: false,
    showInFilter: false,
    showInExcel: true
  }
  ,
  {
    id: 'advertisement.campaign_name',
    align: 'left',
    disablePadding: false,
    label: 'For Campaign',
    sort: false,
    showInFilter: true,
    showInExcel: true
  },
  {
    id: "other_model",
    align: 'left',
    disablePadding: false,
    label: 'Commission For',
    sort: false,
    showInFilter: false,
    showInExcel: true
  },

  {
    id: 'remark',
    align: 'left',
    disablePadding: false,
    label: 'Remark',
    sort: false,
    showInFilter: false,
    showInExcel: true
  },

  {
    id: 'created_at',
    align: 'left',
    disablePadding: false,
    label: 'Created On',
    sort: false,
    showInFilter: false,
    showInExcel: true
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Status',
    sort: false,
    showInFilter: true,
    showInExcel: true
  },

];
function CommissionList(props) {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  function pageEditProps(rowData) {
    navigate('/apps/update-customer/' + rowData?.id);
  }

  function pageViewProps(rowData) {
    navigate('/apps/customer-view/' + rowData?.id);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: 'flex',
          contentCard: 'overflow-hidden',
          header: 'min-h-45 h-45 sm:h-72 sm:min-h-72',
        }}
        header={
          <React.Fragment>
            <CommonListHeader
              title={'Commission'}
              //   action={"/apps/customer/form"}
              navigateBack={() => { navigate(-1) }}
              downloadExcel={hasActionPermission("admin_commission_report_download", allPermissions) ? true : false}
              cols={cols}
              downloadData={tableData?.data?.data}
              downloadPdf={hasActionPermission("admin_commission_report_download", allPermissions) ? true : false}
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            cols={cols}
            isCheckbox={false}
            onGetTableData={onGetTableData}
            resource={'commissions-list-report'}
            actionLength={2}
          />
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default CommissionList;
