import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Paper, Typography, Card, CardContent, Tooltip } from '@mui/material';
import { adv_dashboard_options } from './adv_dashboard_options';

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

function AdQuickPanel() {
  return adv_dashboard_options?.length > 0 ? (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-36 w-full min-w-0 p-24"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {adv_dashboard_options?.map((item, index) => {
        return (
          <motion.div variants={animate} key={index}>
            <Card sx={{}} className='shadow bg-primary-new ' >
              <CardContent
                className="flex justify-center items-center  p-10 m-10 flex-col"
                component={Link}
                to={item?.path}
                style={{ textDecoration: 'none' }}
              >
                <Typography className={`my-0 mb-8 mx-auto text-gray-400`}>{item?.icon}</Typography>
                <Tooltip title={item.title} className="text-center mt-7">
                  <Typography className={`text-base font-600 tracking-tight  text-primary-new`}>
                    {/* {item?.title.length >= 20 ? `${item?.title.slice(0, 20)}...` : item?.title} */}
                  {item?.title}
                  </Typography>
                </Tooltip>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  ) : (
    <div className="mt-10">
      <FuseNoDataFound title={'Data'} />
    </div>
  );
}

export default AdQuickPanel;
