
const defaultImageCropped = (cropperRef) => {
    const cropper = cropperRef?.current;
    if (cropper) {
        const imageElement = cropper?.image;
        const cropperContainer = cropper?.containerData;

        // Ensure that imageElement and cropperContainer are defined
        if (imageElement && cropperContainer) {
            const aspectRatio = imageElement?.naturalWidth / imageElement?.naturalHeight;

            // Calculate the width and height for the cropper container
            let cropperWidth = cropperContainer?.width;
            let cropperHeight = cropperWidth / aspectRatio;

            // Check if the calculated height exceeds the container's height
            if (cropperHeight > cropperContainer?.height) {
                cropperHeight = cropperContainer?.height;
                cropperWidth = cropperHeight * aspectRatio;
            }

            // Set the cropper container size
            cropper.setCanvasData({
                width: cropperWidth,
                height: cropperHeight,
            });
        }
    }
};

export default defaultImageCropped
