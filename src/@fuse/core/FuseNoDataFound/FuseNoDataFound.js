import React from 'react';
// import FuseAnimate from '.';
import Lottie from "react-lottie";
import FuseAnimate from '../FuseAnimate/FuseAnimate';
// import NoDataFound from "./animation/NoDataFound.json";
import NoDataFound from "./NoDataFound.jpg"

// const options = {
//     loop: true,
//     autoplay: true,
//     animationData: NoDataFound,
//     rendererSettings: {
//         preserveAspectRatio: "xMidYMid slice",
//     },
// };

function FuseNoDataFound(props) {
    return (
        <React.Fragment>
            <FuseAnimate animation="transition.slideUpIn" delay={100}>
                {/* <div className="flex items-center justify-center flex-1 h-full">
                    <Typography color="textSecondary" variant="h5">
                        There are no {props.title}!
                    </Typography>
                </div> */}
                <div className="md:w-[50%] my-0 mx-auto">
                    {/* <Lottie options={options} /> */}
                    <img src={NoDataFound} />
                </div>
            </FuseAnimate>
        </React.Fragment>
    );
}
export default FuseNoDataFound;