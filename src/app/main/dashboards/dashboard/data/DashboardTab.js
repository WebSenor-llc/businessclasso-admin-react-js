import React from "react";
import { motion } from "framer-motion";
import CommonWidget from "src/app/common/Widget/CommonWidget";

const DashboardTab = () => {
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
          count={"2"}
          message={"Total Users"}
          messageCount={"4"}
          color={"text-blue-500"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Vendor"}
          count={"2"}
          message={"Total Users"}
          messageCount={"4"}
          color={"text-green-400"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Commission"}
          count={"2"}
          message={"Total Users"}
          messageCount={"4"}
          color={"text-pink-600"}
        />
      </motion.div>
      <motion.div variants={item}>
        <CommonWidget
          name={"Addvertisement"}
          count={"2"}
          message={"Total Users"}
          messageCount={"4"}
          color={"text-grey-600"}
        />
      </motion.div>
    </motion.div>
  );
};

export default DashboardTab;
