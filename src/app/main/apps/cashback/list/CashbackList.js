import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import { Create } from '@mui/icons-material';
import { Tooltip } from '@mui/material';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';

const cols = [
  {
    id: 'user.name',
    align: 'left',
    disablePadding: false,
    label: 'Name',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },

  {
    id: 'advertisement.campaign_name',
    align: 'left',
    disablePadding: false,
    label: 'Campaign Name',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },

  {
    id: 'action_type',
    align: 'left',
    disablePadding: false,
    label: 'Action Aype',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },
  {
    id: 'remark',
    align: 'left',
    disablePadding: false,
    label: 'Remark',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },
  {
    id: 'advertisement.total_view',
    align: 'left',
    disablePadding: false,
    label: 'View On Campaign',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },
  {
    id: 'amount',
    align: 'left',
    disablePadding: false,
    label: 'Amount',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Status',
    sort: false,
    showInFilter: true,
    showInExcel:true,
  },
  {
    id: 'created_at',
    align: 'left',
    disablePadding: false,
    label: 'Created At',
    sort: false,
    showInFilter: false,
    showInExcel:true,
  },
];

function CashbackList(props) {
  console.log('props', props)
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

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
    // <React.Fragment>
    <FusePageCarded
      classes={{
        content: 'flex',
        contentCard: 'overflow-hidden',
        header: 'min-h-45 h-45 sm:h-72 sm:min-h-72',
      }}
      header={
        <>
          <CommonListHeader
            title="Cashback"
            //   action={"/apps/customer/form"}
            navigateBack={()=>{navigate(-1)}}
            downloadExcel={true}
              cols={cols}
              downloadData={tableData?.data?.data} 
          />
        </>
      }
      content={
        <ListTable
          propsFilter={true}
          cols={cols}
          isCheckbox={false}
          isShowFilter
          onGetTableData={onGetTableData}
          resource="cashback-list-report"
          actionLength={2}
        />
      }
      innerScroll
    />
    /* </React.Fragment> */
  );
}

export default CashbackList;
