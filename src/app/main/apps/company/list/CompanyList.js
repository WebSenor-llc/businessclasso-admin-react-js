import FusePageCarded from '@fuse/core/FusePageCarded';
import { Tooltip, Zoom } from '@material-ui/core';
import { Create, MonetizationOn } from '@material-ui/icons';
import ListTable from 'app/main/sharedcomponents/table/ListTable';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import ListHeader from './../../../sharedcomponents/ListHeader';
const cols = [

  {
    id: 'name',
    align: 'left',
    disablePadding: false,
    label: 'Name',
    sort: true,
    showInFilter: true
  },
  {
    id: 'email',
    align: 'left',
    disablePadding: false,
    label: 'Email',
    sort: true,
    showInFilter: true
  },
  {
    id: 'phone',
    align: 'left',
    disablePadding: false,
    label: 'Mobile',
    sort: true,
    showInFilter: true
  },
  {
    id: 'address',
    align: 'left',
    disablePadding: false,
    label: 'address',
    sort: true,
    showInFilter: false
  },
  {
    id: 'company_registration_number',
    align: 'left',
    disablePadding: false,
    label: 'Company Registration Number',
    sort: true,
    // isStatus: true,
    showInFilter: true
  },
  {
    id: 'gst_number',
    align: 'left',
    disablePadding: false,
    label: 'GST Number',
    sort: true,
    showInFilter: true
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Status',
    sort: true,
    showInFilter: true
  },


  {
    id: 'action',
    align: 'left',
    disablePadding: false,
    label: 'Action',
    sort: true,
    isAction: true,
    showInFilter: false
  }
];

function CompanyList(props) {
  const history = useHistory();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  /** redirection to edit cutomer */
  const pageEditProps = rowData => {
    history.push('/apps/company/add-company-form/' + rowData.id);
  };

  const paymentDataProps = (rowData) => {
    history.push('/apps/company/payment/method')
  }
  /** to check permission from child */
  const checkPermission = childData => {
    setPermission(childData);
  };

  const onGetTableData = childData => {
    setTableData(childData);
  };
  const pagePaymentProps = (rowData) => {
    history.push('/apps/payment-gateway/payment-gateway-details/' + rowData.id);
  }

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: 'flex',
          contentCard: 'overflow-hidden',
          header: 'min-h-45 h-45 sm:h-72 sm:min-h-72'
        }}
        header={
          <React.Fragment>
            {allPermissions.length > 0 && (
              <React.Fragment>
                {tableData && (
                  <ListHeader
                    visibleButton={permission}
                    icon={'location_city'}
                    tableCols={cols}
                    tableData={tableData}
                    title={'Company'}
                    checkPermission={checkPermission}
                    permission={'admin_customer_create'}
                    button={'Add New Company'}
                    action={'/apps/company/add-company-form'}
                  />
                )}
              </React.Fragment>
            )}
          </React.Fragment>
        }
        content={
          <React.Fragment>
            {allPermissions.length > 0 && (
              <ListTable
                className="mt-28"
                cols={cols}
                propsFilter={true}
                permissions={allPermissions}
                isCheckbox={false}
                deletableRow={false}
                showPdfAction={true}
                onGetTableData={onGetTableData}
                showNotificationAction={true}
                resource={'company'}
                editCompanyAction={
                  <Tooltip TransitionComponent={Zoom} title="Edit">
                    <Create id="edit" className="mx-10 cursor-pointer " onGetProps={pageEditProps} />
                  </Tooltip>
                }
                paymentGatewayAction={
                  <Tooltip TransitionComponent={Zoom} title="Payment Gateway">
                    <MonetizationOn id="view" onGetProps={pagePaymentProps} className=" cursor-pointer" />
                  </Tooltip>
                }
                actionLength={2}
              />
            )}
          </React.Fragment>
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default CompanyList;


