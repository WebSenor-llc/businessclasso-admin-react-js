/* eslint-disable guard-for-in */
/* eslint-disable no-restricted-syntax */
import FusePageSimple from '@fuse/core/FusePageSimple';
import { styled } from '@mui/material/styles';
import CommonListHeader from 'src/app/common/common-list-header/CommonListHeader';
import { useEffect, useState } from 'react';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import generateRandomColor from 'src/utils/generateRandomColor';
import AccountingAnalytics from './Accounting/AccountingAnalytics';
import { useTranslation } from 'react-i18next';

const Root = styled(FusePageSimple)(({ theme }) => ({
  '& .FusePageSimple-header': {
    backgroundColor: theme.palette.background.paper,
    boxShadow: `inset 0 0 0 1px  ${theme.palette.divider}`,
  },
}));

function SoftwareImprovementDashboard() {
  const [loading, setLoading] = useState(false);
  const [analytics, setAnalytics] = useState([]);
  const {t}=useTranslation('dashboard');
  const FormattedTitle = (string) => {
    let title;
    if (string?.includes('_')) {
      title = string
        ?.split('_')
        .map((el) => el?.charAt(0)?.toUpperCase() + el?.slice(1))
        .join(' ');
    } else {
      title = string?.charAt(0)?.toUpperCase() + string?.slice(1);
    }
    return title;
  };

  const GetStatisticsData = () => {
    setLoading(true);
    apiService
      .getSoftwareImprovementStatistics()
      .then((res) => {
        if (res?.code == 200) {
          const temp = [];
          for (const key in res?.data) {
            console.log(res.data);
            temp.push({
              title: FormattedTitle(key),
              count: res?.data[key] || 0,
              color: generateRandomColor(),
            });
          }
          setAnalytics(temp);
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
      header={<CommonListHeader title={t("TODODASHBOARD")} hideSearch />}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <AccountingAnalytics analytics={analytics} />
          </div>
        )
      }
    />
  );
}

export default SoftwareImprovementDashboard;
