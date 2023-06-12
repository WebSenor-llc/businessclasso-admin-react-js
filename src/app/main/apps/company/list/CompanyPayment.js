import FuseAnimate from '@fuse/core/FuseAnimate';
import FuseAnimateGroup from '@fuse/core/FuseAnimateGroup';
import FusePageCarded from '@fuse/core/FusePageCarded'
import { Button, Icon, Tooltip, Typography, Zoom } from '@material-ui/core';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { useTheme } from '@material-ui/core/styles';
// import { useTheme } from 'styled-components';
import ListHeader from './../../../sharedcomponents/ListHeader';
import ListTable from 'app/main/sharedcomponents/table/ListTable';
import { Create } from '@material-ui/icons';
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


function CompanyPayment(props) {
    const history = useHistory()
    const theme = useTheme();
    const userId = props.match.params?.company_id;
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    // useEffect(() => {
    //     async function paymentGateway() {

    //     }
    // })

    const checkPermission = childData => {
        setPermission(childData);
      };
    const pageEditProps = () => {

      }
      const onGetTableData = (childData) => {
        setTableData(childData);
      };
  return (
    <React.Fragment>
    <FusePageCarded
      classes={{
        content: 'flex',
        contentCard: 'overflow-hidden',
        header: 'min-h-45 h-45 sm:h-72 sm:min-h-72'
      }}
      header={
        <div className="flex items-center justify-between flex-1 w-full">
          <div className="flex flex-col items-start max-w-full">
            <FuseAnimate animation="transition.slideRightIn" delay={300}>
              <Typography
                className="flex items-center normal-case sm:mb-12"
                role="button"
                onClick={() => history.goBack()}
                color="inherit"
              >
                <Icon className="text-20">{theme.direction === 'ltr' ? 'arrow_back' : 'arrow_forward'}</Icon>
                <span className="mx-4">Back To List</span>
              </Typography>
            </FuseAnimate>

            <div className="flex items-center max-w-full">
              <div className="flex flex-col min-w-0 mx-8 mb-3 sm:mc-16">
                <FuseAnimate animation="transition.slideLeftIn" delay={300}>
                  <Typography className="truncate text-16 sm:text-20"> Company Payment Gateway </Typography>
                </FuseAnimate>
              </div>
            </div>
          </div>
          {/* <FuseAnimateGroup
            enter={{
              animation: 'transition.slideRightIn'
            }}
            leave={{
              animation: 'transition.slideRightIn'
            }}
          >
            <Button
            //   onClick={removeFormData}
              className="mx-10 lg:my-0 my-10 normal-case whitespace-no-wrap"
              variant="contained"
              color="primary"
            >
              Edit
            </Button>

            <Button
              className="normal-case whitespace-no-wrap"
              variant="contained"
              type="submit"
              color="secondary"
            //   onClick={() => handleSubmit()}
              value="legacy"
            >
              {userId ? 'Update' : 'Save'}
            </Button>
          </FuseAnimateGroup> */}
        </div>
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
              resource={'payment-gateway'}
              editCompanyAction={
                <Tooltip TransitionComponent={Zoom} title="Edit">
                  <Create id="edit" className="mx-8 cursor-pointer " onGetProps={pageEditProps} />
                  {/* <AttachMoneyIcon/> */}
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
  )
}

export default CompanyPayment