import { Paper, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import clsx from "clsx"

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
      <div className="px-24 pb-24">
        <Typography variant="h5" className="mb-10">
          Statistics
        </Typography>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  w-full min-w-0 "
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
                  className={`cursor-pointer flex flex-col bg-primary-new  ${item.herf !== null && "hover:border"} border-2 hover-border flex-auto shadow rounded-md py-8 overflow-hidden`}
                >
                  <div className="text-center">
                    <Typography
                      className={`text-4xl  font-medium text-icon-secondary-new`}

                    >
                      {item?.value}
                    </Typography>
                    <Typography className={`text-lgfont-600 tracking-tight  text-primary-new`}>
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full"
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
          className="grid grid-cols-1 sm:grid-cols-4  w-full min-w-0"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {dashboardData?.middle?.map((item, index) => {
            const small_font = item?.title == "Total Monthly Turn Over" || item?.title == "Total Monthly Income"

            return (
              <motion.div variants={animate} initial="hidden" animate="show">
                <Paper
                  key={index}
                  onClick={() => navigate(item?.herf)}
                  className={`h-full cursor-pointer flex flex-col bg-primary-new flex-auto   ${item.herf !== null && "hover:border"} hover-border  border-2 py-8 shadow rounded-md overflow-hidden`}
                >
                  <div className="text-center flex flex-col justify-center h-full">
                    <Typography
                      className={clsx(
                        "font-medium text-icon-secondary-new",
                        small_font ? "text-xl" : "text-4xl"
                      )}
                    >
                      {item?.value}
                    </Typography>
                    <Typography className="text-md font-600 tracking-tight  text-primary-new">
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full "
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
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4  w-full min-w-0"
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
                  className={`cursor-pointer flex flex-col bg-primary-new  after:flex-auto ${item.herf !== null && "hover:border"} hover-border border-2 py-8 shadow rounded-md overflow-hidden`}
                >
                  <div className="text-center ">
                    <Typography
                      className="text-4xl font-medium text-icon-secondary-new"

                    >
                      {item?.value}
                    </Typography>
                    <Typography className="text-md  font-600 tracking-tight  text-primary-new">
                      {item?.title}
                    </Typography>
                  </div>
                  <Typography
                    className="flex flex-col items-baseline justify-center w-full"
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
