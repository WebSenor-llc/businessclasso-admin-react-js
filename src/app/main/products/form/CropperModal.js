import { useRef } from "react";
import { Button } from "@mui/material"
import { Cropper } from "react-cropper";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"

function CropperModal({ show, setShow, cropperImg, setValue, setProductImages, productImages }) {
    const cropperRef = useRef(null);

    const onCrop = () => {
        let cropper = "";
        cropper = cropperRef?.current?.cropper;
        let newImg = "";
        newImg = cropper?.getCroppedCanvas()?.toDataURL();
        fetch(newImg).then((res) => res.blob()).then((blob) => {
            newImg = new File([blob], "File name", {
                type: "image/png",
            });
            setProductImages([...productImages, { url: newImg, primary_key: '' }]);
            setValue("productImages", [...productImages, { url: newImg, primary_key: '' }]);
        });
        setShow(false)
    };

    function handleClose() {
        setShow(false)
        setProductImages([...productImages])
        setValue("productImages", [...productImages])
    }

    return (
        <CommonActionModal
            open={show}
            handleClose={handleClose}
            content={
                <div>
                    <Cropper
                        ref={cropperRef}
                        src={cropperImg?.url && URL.createObjectURL(cropperImg?.url)}
                        style={{ height: 400, width: "100%" }}
                        guides={true}
                        scale={1}
                        viewMode={2}
                    />
                </div>
            }
            actions={
                <>
                    <Button
                        variant="contained"
                        className="mr-4 mt-8 primary-color"
                        color="secondary"
                        onClick={handleClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        className="mr-4 mt-8"
                        color="secondary"
                        onClick={onCrop}
                    >
                        Done
                    </Button>
                </>
            }
        />
    )
}

export default CropperModal