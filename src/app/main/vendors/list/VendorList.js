/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable react/jsx-fragments */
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
    id: 'name',
    align: 'left',
    disablePadding: false,
    label: 'Name',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'email',
    align: 'left',
    disablePadding: false,
    label: 'Email',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'mobile',
    align: 'left',
    disablePadding: false,
    label: 'Mobile',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'created_at',
    align: 'left',
    disablePadding: false,
    label: 'Created On',
    sort: false,
    showInFilter: true,
  },
  {
    id: 'status',
    align: 'left',
    disablePadding: false,
    label: 'Active',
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

function VendorList(props) {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  function pageEditProps(rowData) {
    navigate('/apps/update-vendor/' + rowData?.id);
  }

  function pageViewProps(rowData) {
    navigate('/apps/vendor-view/' + rowData?.id);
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
            <CommonListHeader title="Vendors" action="/apps/vendor/form" />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter
            cols={cols}
            onGetTableData={onGetTableData}
            resource="vendor"
            editRoleAction={
              <Create
                id="edit"
                className="cursor-pointer text-gray-800"
                onGetProps={pageEditProps}
              />
            }
            viewRowData={
              <Tooltip title="Vendor Overview">
                <RemoveRedEyeOutlinedIcon
                  id="view"
                  className="cursor-pointer text-gray-800"
                  onGetProps={pageViewProps}
                />
              </Tooltip>
            }
            actionLength={2}
          />
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default VendorList;
