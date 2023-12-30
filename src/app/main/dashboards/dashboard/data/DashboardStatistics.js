import { Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const container = {
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const animate = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function DashboardStatistics({ dashboardData }) {
  const navigate = useNavigate();

  return (
    dashboardData && (
      <div className="p-24">
         <Typography variant="h5" className="mb-10">
            Statistics
          </Typography>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 w-full min-w-0 "
          variants={container}
          initial="hidden"
          animate="show"
        >
         
          {dashboardData?.top?.map((item, index) => {
            return (
              <motion.div variants={animate} initial="hidden" animate="show">
                <Paper
                  key={index}
                  onClick={() => navigate(item?.herf)}
                  className={`cursor-pointer flex flex-col bg-primary-new  ${item.herf!==null&&"hover:border"} hover-border flex-auto shadow rounded-2xl overflow-hidden`}
                >
                  <div className="text-center mt-8">
                    <Typography
                      className={`text-4xl mt-20 font-medium text-icon-secondary-new`}
                      
                    >
                      {item?.value}
                    </Typography>
                    <Typography className={`text-lg mt-20 font-600 tracking-tight  text-primary-new`}>
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full mt-20 mb-20"
                    color="text.secondary"
                  >
                    {item?.sub?.length > 0 &&
                      item?.sub?.map((sub, key) => (
                        <span className="truncate my-2 mx-auto" key={key}>
                          {sub?.title}:{" "}
                          <span className="ml-3">{sub?.value}</span>
                        </span>
                      ))}
                  </Typography>
                </Paper>
              </motion.div>
            );
          })}
        
         
        </motion.div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-4 gap-24 w-full min-w-0 p-24"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {dashboardData?.middle?.map((item, index) => {
            return (
              <motion.div variants={animate} initial="hidden" animate="show">
                <Paper
                  key={index}
                  onClick={() => navigate(item?.herf)}
                  className={`cursor-pointer flex flex-col bg-primary-new flex-auto   ${item.herf!==null&&"hover:border"} hover-border shadow rounded-2xl overflow-hidden`}
                >
                  <div className="text-center mt-8">
                    <Typography
                      className="text-4xl mt-20 font-medium text-icon-secondary-new"
                      
                    >
                      {Number(item?.value).toFixed(2)}
                    </Typography>
                    <Typography className="text-lg mt-20 font-600 tracking-tight  text-primary-new">
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full mt-20 mb-20"
                    color="text.secondary"
                  >
                    {item?.sub?.length > 0 &&
                      item?.sub?.map((sub, key) => (
                        <span className="truncate my-2 mx-auto" key={key}>
                          {sub?.title}:{" "}
                          <span className="ml-3">{sub?.value}</span>
                        </span>
                      ))}
                  </Typography>
                </Paper>
              </motion.div>
            );
          })}  
        </motion.div>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
          variants={container}
          initial="hidden"
          animate="show"
        >
           {dashboardData?.last?.map((item, index) => {
            return (
              <motion.div variants={animate} initial="hidden" animate="show">
                <Paper
                  key={index}
                  onClick={() => navigate(item?.herf)}
                  className={`cursor-pointer flex flex-col bg-primary-new min-h-144 after:flex-auto ${item.herf!==null&&"hover:border"} hover-border shadow rounded-2xl overflow-hidden`}
                >
                  <div className="text-center mt-8">
                    <Typography
                      className="text-4xl mt-20 font-medium text-icon-secondary-new"
                      
                    >
                      {item?.value}
                    </Typography>
                    <Typography className="text-lg mt-20 font-600 tracking-tight  text-primary-new">
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full mt-20 mb-20"
                    color="text.secondary"
                  >
                    {item?.sub?.length > 0 &&
                      item?.sub?.map((sub, key) => (
                        <span className="truncate my-2 mx-auto" key={key}>
                          {sub?.title}:{" "}
                          <span className="ml-3">{sub?.value}</span>
                        </span>
                      ))}
                  </Typography>
                </Paper>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    )
  );
}

export default DashboardStatistics;
