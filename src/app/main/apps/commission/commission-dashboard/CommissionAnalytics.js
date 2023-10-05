import { Paper, Typography, Card, CardContent, Tooltip } from '@mui/material';
import { minHeight } from '@mui/system';
import { motion } from 'framer-motion';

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

function CommissionAnalytics({ analytics }) {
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
            <motion.div variants={animate} key={index}>
              {/* <Paper className="p-20 flex flex-col text-center flex-auto shadow rounded-2xl overflow-hidden">
                <Typography
                  className="text-[20px] font-medium tracking-tight leading-6 truncate"
                  color="text.secondary"
                >
                  {item?.title}
                </Typography>
                <Typography
                  className="mt-[20px] text-[30px] font-bold tracking-tight leading-none"
                  style={{ color: item?.color }}
                >
                  {item?.count}
                </Typography>
              </Paper> */}
              <Card className="cursor-pointer" sx={{ height: 130 }}>
                <CardContent className="flex justify-center items-center p-10 m-10 flex-col">
                  <Tooltip title={item?.count} placement="top">
                    <Typography
                      className="text-5xl sm:text-5xl font-bold tracking-tight truncate leading-none p-10 "
                      variant="body2"
                      style={{ color: item?.color }}
                    >
                      {item?.count}
                    </Typography>
                  </Tooltip>

                  <Tooltip title={item?.title} placement="top">
                    <Typography
                      className="text-md font-medium tracking-tight  flex-wrap mt-5 text-center"
                      color="text.secondary"
                    >
                      {item?.title}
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
}

export default CommissionAnalytics;
