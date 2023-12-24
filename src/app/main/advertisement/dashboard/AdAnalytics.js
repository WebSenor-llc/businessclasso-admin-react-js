import { Paper, Typography, Card, CardContent, Tooltip } from '@mui/material';
import { minHeight } from '@mui/system';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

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

function AdAnalytics({ analytics }) {
  const navigate = useNavigate()

  return (
    <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {analytics?.map((item, index) => {
          return (
            <motion.div
              variants={animate}
              initial="hidden"
              animate="show">
              <Paper
                key={index}
                onClick={() => navigate(item?.herf)}
                className={`cursor-pointer flex flex-col justify-center flex-auto bg-primary-new min-h-[17.4rem] ${item.herf!==null&&"hover:border"} hover-border shadow rounded-2xl overflow-hidden`}>
                <div className="text-center mt-8">
                  <Typography className="text-3xl mt-20 font-500 min-h-[3.4rem] text-icon-primary">
                  {item?.value?.toString().includes(".")
                      ? Number(item?.value).toFixed(2)
                      : item?.value===null?'N/A':item?.value}
                  </Typography>
                  <Typography className="text-lg mt-20 font-600 tracking-tight  text-primary-new min-h-24"
                  >
                    {item?.title}
                  </Typography>
                </div>
                <Typography
                  className="flex flex-col font-600 items-baseline justify-center text-primary-new w-full mt-10 mb-20"
               
                >
                  {item?.sub?.length > 0 && item?.sub?.map((sub, key) => (
                    <span className="truncate my-2 mx-auto" key={key}>
                      {sub?.title}: <span className="ml-3">{sub?.value}</span>
                    </span>
                  ))}
                </Typography>
              </Paper>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  );
}

export default AdAnalytics;
