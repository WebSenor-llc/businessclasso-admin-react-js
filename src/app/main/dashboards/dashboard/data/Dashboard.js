import FusePageSimple from '@fuse/core/FusePageSimple';
import withReducer from 'app/store/withReducer';
import { styled } from '@mui/material/styles';
import reducer from '../../project/store';
import DashboardStatistics from './DashboardStatistics';
import DashboardAppHeader from '../Header/DashboardAppHeader';
import { useEffect, useState } from 'react';
import FuseLoading from '@fuse/core/FuseLoading';
import apiService from 'src/app/services/apiService/apiService';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function DashboardApp() {
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('')
  const [filteredData, setFilteredData] = useState([])
  const [dashboardData, setDashboardData] = useState([])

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
        const tempData = []
        for (const key in res?.data) {
          const title = key?.split('_')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
          tempData.push({ title, count: res?.data[key], color: generateRandomColor() })
        }

        setDashboardData(res?.data)
        setFilteredData(res?.data)
      }
    })
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <Root
      header={<DashboardAppHeader />}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <DashboardStatistics
              dashboardData={dashboardData}
              filteredData={filteredData}
              setDashboardData={setDashboardData}
              searchText={searchText}
              setSearchText={setSearchText}
            />
          </div >
        )
      }
    />
  );
}

export default withReducer('projectDashboardApp', reducer)(DashboardApp);
