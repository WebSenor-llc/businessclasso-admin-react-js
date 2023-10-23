import FusePageSimple from '@fuse/core/FusePageSimple';
import { styled } from '@mui/material/styles';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';
import { useEffect, useState } from 'react';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import generateRandomColor from 'src/utils/generateRandomColor';
import ActiveUserAnalytics from './ActiveUserAnalytics';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function ActiveUserDashboard() {
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState([]);

  const GetStatisticsData = () => {
    setLoading(true);
    apiService
      .getActiveUserStatistics()
      .then((res) => {
        if (res?.code == 200) {
          console.log(res)
           const tempData = []
          for (let i = 0; i < res?.data?.length; i++) {
            tempData.push({ ...res?.data[i], color: generateRandomColor() })
          }
          console.log(tempData)
          setAnalytics(tempData);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    GetStatisticsData();
  }, []);

  return (
    <Root
      header={<CommonListHeader title="Active Users Dashboard" hideSearch />}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <ActiveUserAnalytics analytics={analytics} />
          </div>
        )
      }
    />
  );
}

export default ActiveUserDashboard;
