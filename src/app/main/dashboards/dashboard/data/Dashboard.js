import FusePageSimple from '@fuse/core/FusePageSimple';
import { styled } from '@mui/material/styles';

import FuseLoading from '@fuse/core/FuseLoading';
import store from 'app/store/index';
import { useEffect, useState } from 'react';
import OneSignal from 'react-onesignal';
import apiService from 'src/app/services/apiService/apiService';
import AppConfig from 'src/utils/appConfig';
import generateRandomColor from 'src/utils/generateRandomColor';
import DashboardAppHeader from '../Header/DashboardAppHeader';
import DashboardQuickPanel from './DashboardQuickPanel';
import DashboardStatistics from './DashboardStatistics';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
   // boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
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
        const tempData = {
          top: [],
          middle: [],
          last: []
        }
        for (let i = 0; i < res?.data?.top?.length; i++) {
          tempData['top'].push({ ...res?.data?.top[i], color: generateRandomColor() })
        }
        for (let i = 0; i < res?.data?.middle?.length; i++) {
          tempData['middle'].push({ ...res?.data?.middle[i], color: generateRandomColor() })
        }
        for (let i = 0; i < res?.data?.last?.length; i++) {
          tempData['last'].push({ ...res?.data?.last[i], color: generateRandomColor() })
        }
        setDashboardData(tempData)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false));
  }

  const runOneSignal = async () => {
    await OneSignal.init({
      appId: userConfig?.data?.ONESIGNAL_ADMIN_APPID || AppConfig.oneSignalAppId,
      allowLocalhostAsSecureOrigin: true
    });
    OneSignal.Notifications.requestPermission(true)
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
          <div className="w-full bg-white p-10 lg:ltr:pr-0 lg:rtl:pl-0">
            <DashboardStatistics dashboardData={dashboardData} />
            <DashboardQuickPanel />
          </div>
        )
      }
    />
  );
}

export default DashboardApp;
