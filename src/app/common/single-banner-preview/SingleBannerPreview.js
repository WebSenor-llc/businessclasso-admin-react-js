import { Backdrop } from "@mui/material"
import { useEffect } from "react"

function SingleBannerPreview({ show, setShow, data }) {

    const handleClose = () => {
        setShow(false)
    }

    const handleMediaClick = (event) => {
        event.stopPropagation()
    }

    useEffect(() => {
        const handleEscKey = (event) => {
            if (event.keyCode === 27) {
                handleClose();
            }
        };
        if (show) {
            window.addEventListener("keydown", handleEscKey);
        } else {
            window.removeEventListener("keydown", handleEscKey);
        }
        return () => {
            window.removeEventListener("keydown", handleEscKey);
        };
    }, [show]);

    return (
        <Backdrop
            sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={show}
            onClick={handleClose}
        >
            <div className="h-[60%] w-[50%]">
                {data?.type == 'Video' ? (
                    <video
                        src={data?.url}
                        controls
                        className="h-full w-full"
                        onClick={handleMediaClick}
                    ></video>
                ) : (
                    <img
                        src={data?.url}
                        alt="sdfsf"
                        className="w-full h-full"
                        onClick={handleMediaClick}
                    />
                )}
            </div>
        </Backdrop>
    )
}

export default SingleBannerPreview
