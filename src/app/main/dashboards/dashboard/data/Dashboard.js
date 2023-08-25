import FusePageSimple from '@fuse/core/FusePageSimple';
import withReducer from 'app/store/withReducer';
import { styled } from '@mui/material/styles';
import reducer from '../../project/store';
import DashboardStatistics from './DashboardStatistics';
import DashboardAppHeader from '../Header/DashboardAppHeader';
import { useEffect, useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import FuseLoading from '@fuse/core/FuseLoading';
import apiService from 'src/app/services/apiService/apiService';
import DashboardQuickPanel from './DashboardQuickPanel';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function DashboardApp() {
  const [tabValue, setTabValue] = useState(0)
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [searchText, setSearchText] = useState('')

  const generateRandomColor = () => {
    const letters = '0123456789ABCDEF'
    let color = '#'
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)]
    }
    return color
  }

  const getDashboardData = () => {
    setLoading(true)
    apiService.getDashboardStatistics().then(res => {
      if (res?.code == 200) {
        // object into array ->
        const tempData = []
        for (const key in res?.data) {
          const title = key?.split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
          tempData.push({ title, count: res?.data[key], color: generateRandomColor() })
        }

        setDashboardData(tempData)
        setFilteredData(tempData)
      }
    })
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  const handleChangeTab = (e, value) => {
    setTabValue(value)
  }

  return (
    <Root
      header={<DashboardAppHeader />}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <Tabs
              value={tabValue}
              onChange={handleChangeTab}
              indicatorColor="secondary"
              textColor="inherit"
              variant="scrollable"
              scrollButtons={false}
              className="w-full px-24 -mx-4 min-h-40"
              classes={{ indicator: 'flex justify-center bg-transparent w-full h-full' }}
              TabIndicatorProps={{
                children: (
                  <Box
                    sx={{ bgcolor: 'text.disabled' }}
                    className="w-full h-full rounded-full opacity-20"
                  />
                ),
              }}
            >
              <Tab
                className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                disableRipple
                label="Analytics"
              />
              <Tab
                className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                disableRipple
                label="Quick Panel"
              />
            </Tabs>

            {tabValue == 0 &&
              <DashboardStatistics
                dashboardData={dashboardData}
                filteredData={filteredData}
                setDashboardData={setDashboardData}
                searchText={searchText}
                setSearchText={setSearchText}
              />
            }

            {tabValue == 1 &&
              <DashboardQuickPanel
                searchText={searchText}
                setSearchText={setSearchText}
              />
            }
          </div >
        )
      }
    />
  );
}

export default withReducer('projectDashboardApp', reducer)(DashboardApp);
