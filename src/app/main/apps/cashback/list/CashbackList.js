import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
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
    showInExcel: true,
  },
  {
    id: 'sale.store.business_name',
    align: 'left',
    disablePadding: false,
    label: 'Business Name',
    sort: false,
    showInFilter: true,
    showInExcel: true,
  },
  {
    id: 'remark',
    align: 'left',
    disablePadding: false,
    label: 'Remark',
    sort: false,
    showInFilter: true,
    showInExcel: true,
  },
  {
    id: 'amount',
    align: 'left',
    disablePadding: false,
    label: 'Amount',
    sort: false,
    showInFilter: true,
    showInExcel: true,
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Status',
    sort: false,
    showInFilter: true,
    showInExcel: true,
  },
  {
    id: 'created_at',
    align: 'left',
    disablePadding: false,
    label: 'Created At',
    sort: false,
    showInFilter: false,
    showInExcel: true,
  },
];

function CashbackList() {
  const { t } = useTranslation("cashback-report")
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
    <FusePageCarded
      classes={{
        content: 'flex',
        contentCard: 'overflow-hidden',
        header: 'min-h-45 h-45 sm:h-72 sm:min-h-72',
      }}
      header={
        <>
          <CommonListHeader
            title={t("CASHBACKREPORT")}
            navigateBack={() => { navigate(-1) }}
            downloadExcel={true}
            cols={["user.name", "sale.store.business_name", "remark", "amount", "status", "created_at"]}
            downloadData={tableData?.data?.data}
            downloadPdf={true}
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
  );
}

export default CashbackList;
