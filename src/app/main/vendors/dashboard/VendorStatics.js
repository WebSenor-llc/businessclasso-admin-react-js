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

function VendorStatics({ analytics }) {
  return (
    <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-24 w-full min-w-0 p-24"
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
              <Card sx={{ minHeight: 140 }}>
                <CardContent className="grid p-10 m-10 grid-cols-3 gap-5">
                  {/* <Tooltip
                    title={item?.title}
                    placement="top"
                    className="col-span-1 flex justify-center"
                  > */}
                  {/* <div> */}
                  <Typography
                    className="px-16 text-base font-medium  col-span-2 flex justify-self-center items-center flex justify-center tracking-tight leading-6 text-ellipsis	"
                    color="text.secondary"
                  >
                    {/* {item?.title.length >= 20 ? `${item?.title.slice(0, 20)}...` : item?.title} */}
                    {item?.title}
                  </Typography>
                  {/* </Tooltip> */}
                  {/* </div> */}
                  {/* <div> */}

                  <Typography
                    className="text-4xl text-ellipsis	 sm:text-3xl flex justify-self-center font-bold tracking-tight col-span-1 leading-none mt-5"
                    variant="body2"
                    style={{ color: item?.color }}
                  >
                    {item?.count}
                  </Typography>
                  {/* </div> */}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

export default VendorStatics;
