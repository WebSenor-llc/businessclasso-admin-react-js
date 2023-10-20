import { Paper, Typography, Card, CardContent, Tooltip, IconButton } from '@mui/material';
import { minHeight } from '@mui/system';
import { motion } from 'framer-motion';
import generateRandomColor from 'src/utils/generateRandomColor';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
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

function Analytics({ analytics }) {
  return (
    <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-24 w-full min-w-0 p-24"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {analytics?.map((item, index) => {
          console.log(item)
          return (
            <Paper className="flex flex-col flex-auto shadow rounded-2xl overflow-hidden min-h-[221px]">
            <div className="flex items-center justify-between px-8 pt-12">
              <Typography
                className="px-16 text-lg font-medium tracking-tight leading-6 truncate"
                color="text.secondary"
              >
                {Object.keys(item)}
              </Typography>
              <IconButton aria-label="more" size="large">
                <FuseSvgIcon>heroicons-outline:dots-vertical</FuseSvgIcon>
              </IconButton>
            </div>
            <div className="text-center mt-8">
              <Typography className={`text-7xl sm:text-8xl font-bold tracking-tight leading-none ${generateRandomColor()}`}>
                {Object.values(item)}
              </Typography>
              <Typography className={`text-lg font-medium ${generateRandomColor()}`}>
                  {name}
              </Typography>
            </div>
            <Typography
              className="flex items-baseline justify-center w-full mt-20 mb-24"
              color="text.secondary"
            >
              <span className="truncate">
                 {Object.keys(item)}
              </span>{Object.values(item)!==""&&':'}
              <b className="px-8">{Object.values(item)}</b>
            </Typography>
          </Paper>
        )})}
      </motion.div>
    </div>
  );
}

export default Analytics;
