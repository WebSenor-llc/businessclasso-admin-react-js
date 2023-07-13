import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import CommonWidget from "src/app/common/Widget/CommonWidget";
import apiService from "src/app/services/apiService/apiService";

const DashboardTab = () => {
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState();
console.log(dashboardData);
  const getDashboardData = () => {
    apiService
      .getDashboardStatistics()
      .then((res) => {
        if (res.code === 200) {
          setDashboardData(res);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getDashboardData();
}, []);

  const container = {
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={item}>
        <CommonWidget
          name={"User"}
          count={dashboardData?.data?.data?.total_customer}
          message={"Total Users"}
          messageCount={dashboardData?.data?.data?.total_customer}
          color={"text-blue-500"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Vendor"}
          count={dashboardData?.data?.data?.total_vendor}
          message={"Total Users"}
          messageCount={dashboardData?.data?.data?.total_vendor}
          color={"text-green-400"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Store"}
          count={dashboardData?.data?.data?.total_store}
          message={"Total Store"}
          messageCount={dashboardData?.data?.data?.total_store}
          color={"text-pink-600"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Addvertisement"}
          count={dashboardData?.data?.data?.total_advertisement
          }
          message={"Total Users"}
          messageCount={dashboardData?.data?.data?.total_advertisement}
          color={"text-grey-600"}
        />
      </motion.div>
    </motion.div>
  );
};

export default DashboardTab;
