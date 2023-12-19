import FusePageSimple from '@fuse/core/FusePageSimple';
import withReducer from 'app/store/withReducer';
import { styled } from '@mui/material/styles';

import DashboardStatistics from './DashboardStatistics';
import DashboardAppHeader from '../Header/DashboardAppHeader';
import { useEffect, useState } from 'react';
import FuseLoading from '@fuse/core/FuseLoading';
import apiService from 'src/app/services/apiService/apiService';
import generateRandomColor from 'src/utils/generateRandomColor';
import OneSignal from 'react-onesignal';
import store from 'app/store/index';
import AppConfig from 'src/utils/appConfig';
import DashboardQuickPanel from './DashboardQuickPanel';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function DashboardApp() {
  const { userConfig } = store.getState()
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState([])

  const getDashboardData = () => {
    setLoading(true)
    apiService.getDashboardStatistics().then(res => {
      if (res?.code == 200) {
        const tempData = []
        for (let i = 0; i < res?.data?.length; i++) {
          tempData.push({ ...res?.data[i], color: generateRandomColor() })
        }
        setDashboardData(tempData)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false));
  }

  const runOneSignal = async () => {
    await OneSignal.init({
      appId: userConfig?.data?.ONESIGNAL_APPID || AppConfig.oneSignalAppId,
      allowLocalhostAsSecureOrigin: true
    });
    OneSignal.login(localStorage.getItem(AppConfig.userUuid))
    OneSignal.Slidedown.promptPush()
    OneSignal.Notifications.addEventListener('foregroundWillDisplay', (event) => {
      console.log('notiifcation -> ', event)
    })
  }

  useEffect(() => {
    runOneSignal()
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
            <DashboardStatistics dashboardData={dashboardData} />
            <DashboardQuickPanel />
          </div>
        )
      }
    />
  );
}

export default DashboardApp;
