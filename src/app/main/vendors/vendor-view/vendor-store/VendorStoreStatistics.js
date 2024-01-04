import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import { Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";

function VendorStoreStatistics() {
  const { store_id } = useParams();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [statisticsData, setStatisticsData] = useState([]);

  const container = {
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const divItem = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const getStoreStatisticsData = () => {
    setLoading(true);

    apiService
      .getStoreStatistics(store_id)
      .then((res) => {
        setStatisticsData(res?.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getStoreStatisticsData();
  }, []);

  if (loading) {
    return <FuseLoading />;
  }
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 w-full min-w-0 p-24"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {statisticsData?.map((item, index) => (
        <motion.div variants={divItem} key={index} className="cursor-pointer" onClick={()=>{
          navigate(item?.href, {
            state:{
              store_id: store_id
            }
          })
        }}>
          <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-8 pt-12">
              <Typography className="px-16 text-lg font-medium tracking-tight leading-6 truncate text-primary-new">
                {item?.title}
              </Typography>
            </div>
            <div className="text-center mt-8 mb-24">
              <Typography
                className={`text-7xl sm:text-8xl font-bold tracking-tight leading-none text-icon-secondary-new`}
              >
                {item?.total}
              </Typography>
            </div>
          </Paper>
        </motion.div>
      ))}
    </motion.div>
  );
}

export default VendorStoreStatistics;
