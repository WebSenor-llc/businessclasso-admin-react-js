import { useEffect, useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import { motion } from "framer-motion";
import { Card, CardContent, Tooltip, Typography } from "@mui/material";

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

const DigitalScreenAnalytics = () => {
  const [analytics, setAnalytics] = useState([]);

  const getDigitalScreenAnalytics = async () => {
    try {
      const response = await apiService.getDigitalScreenAnalytics();
      const temp = [];

      if (response) {
        for (const key in response) {
          temp.push({
            name: commonUtils.convertKeyIntoLabel(key),
            value: response?.[key],
          });
        }
      }

      setAnalytics(temp);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDigitalScreenAnalytics();
  }, []);

  return (
    <div className="w-full p-12">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {analytics?.map((item, index) => {
          return (
            <motion.div variants={animate} key={index}>
              <Card className="cursor-pointer" sx={{ height: 130 }}>
                <CardContent className="flex justify-center items-center p-10 m-10 flex-col">
                  <Typography
                    className="text-5xl font-bold tracking-tight leading-none p-10 "
                    variant="body2"
                    style={{ color: "#f96438" }}
                  >
                    {item?.value}
                  </Typography>
                  <Tooltip title={item?.name} placement="top">
                    <Typography
                      className="font-medium tracking-tight  flex-wrap mt-5 text-center"
                      color="text.secondary"
                    >
                      {item?.name}
                    </Typography>
                  </Tooltip>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default DigitalScreenAnalytics;
