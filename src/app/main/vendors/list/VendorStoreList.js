/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/jsx-fragments */
import FusePageCarded from '@fuse/core/FusePageCarded/FusePageCarded';
import { Create } from '@mui/icons-material';
import { Button, Tooltip } from '@mui/material';
import RemoveRedEyeOutlinedIcon from '@mui/icons-material/RemoveRedEyeOutlined';
import ListTable from 'app/shared-components/table/ListTable';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';

const cols = [
  {
    id: 'business_name',
    align: 'left',
    disablePadding: false,
    label: 'Business Name',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'business_type',
    align: 'left',
    disablePadding: false,
    label: 'Business Type',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'business_mobile',
    align: 'left',
    disablePadding: false,
    label: 'Business Mobile',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'action',
    align: 'left',
    disablePadding: false,
    label: 'Action',
    sort: false,
    isAction: true,
    showInFilter: false,
  },
];

function VendorStoreList(props) {
  const navigate = useNavigate();
  const params=useParams();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  function pageEditProps(rowData) {
    navigate('/apps/partner-store-update/' + rowData?.id);
  }

  function pageViewProps(rowData) {
    console.log(rowData)
    /* window.open( `${rowData?.quotation_qr_src}`,'_blank') */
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
            <CommonListHeader title="Business Details"  navigateBack={()=>{navigate(-1)}}/>
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter
            cols={cols}
            isCheckbox={false}
            onGetTableData={onGetTableData}
            resource={`vendor-store/${params?.partner_id}`}
            editBusinessAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={pageEditProps}
              >
                Edit
              </Button>
            }
            downloadBusinessAction={
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={pageViewProps}
                >
                  Download QR
                </Button>
            }
           
            actionLength={2}
          />
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default VendorStoreList;
