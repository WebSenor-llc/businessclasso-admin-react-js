import FusePageSimple from '@fuse/core/FusePageSimple';
import { styled } from '@mui/material/styles';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';
import { useEffect, useState } from 'react';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import generateRandomColor from 'src/utils/generateRandomColor';
import AccountingAnalytics from '../Accounting/AccountingAnalytics';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function PrintingDashboard() {
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState([]);
  const {t}=useTranslation('dashboard');
  const navigate=useNavigate();
  const GetStatisticsData = () => {
    setLoading(true);
    apiService
      .getPrintingData()
      .then((res) => {
        if (res?.code == 200) {
          const tempData = []
          for (let i = 0; i < res?.data?.length; i++) {
            tempData.push({ ...res?.data[i], color: generateRandomColor() })
          }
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
      header={<CommonListHeader title={t("PRINTINGDASHBOARD")} hideSearch  navigateBack={() => { navigate(-1) }}/>}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="w-full p-12 bg-white h-full pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <AccountingAnalytics analytics={analytics} />
          </div>
        )
      }
    />
  );
}

export default PrintingDashboard;
