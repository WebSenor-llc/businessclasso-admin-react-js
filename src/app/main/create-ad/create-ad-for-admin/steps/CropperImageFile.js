import { Component } from 'react';


import 'cropperjs/dist/cropper.css';
import Cropper from 'react-cropper';

//import './style.css';

class CropperImageFile extends Component {
  constructor() {
    super();

    this.state = {
      image: true,
      ratio: 1 / 1,
      scale: 1,
      blob: true,
    };

    console.log(this.state.ratio);

    this.cropper = null;

    this.uploadFile = this.uploadFile.bind(this);
     this.setCrop = this.setCrop.bind(this);
    this.crop = this.crop.bind(this);
    this.rotate = this.rotate.bind(this);
    this.saveImage = this.saveImage.bind(this);
  }

  uploadFile(e) {
    console.log(e[0]);

    this.setState({
      image: e[0].preview,
    });
  }

  setCrop(e) {
    const crop = e;

    this.setState({
      crop,
    });
  }

  rotate(method) {
    const data = this.cropper.getImageData();
    const { scaleY, scaleX } = data;

    const newScaleX = scaleX === 1 ? -1 : 1;
    const newScaleY = scaleY === 1 ? -1 : 1;

    switch (method) {
      case 'left':
        this.cropper.rotate(-90);
        break;
      case 'right':
        this.cropper.rotate(90);
        break;
      case 'flip-x':
        this.cropper.scale(newScaleX, scaleY);
        break;
      case 'flip-y':
        this.cropper.scale(scaleX, newScaleY);
        break;
    }
  }

  crop(e) {
    const { detail } = e;

     this.setState({
      cropWidth: detail.width,
      cropHeight: detail.height,
    });
  }

  saveImage() {
    this.cropper.getCroppedCanvas().toBlob((blob) => console.log(blob));
  }

  setRatio(ratio, cb = false) {
    cropperRef.current.setData({
      width: 500,
      height:10,
    });
    this.setState({
      ratio: ratio.width / ratio.height,
    });
    // switch (ratio) {
    //   case '11': {
    //     this.setState({ ratio: 1 / 1 });
    //     break;
    //   }

    //   case 'cover': {
    //     this.setState({ ratio: 1920 / 500 });
    //     break;
    //   }
    // }

    // cb && cb;
  }

  render() {
    {
      console.log(this.state);
    }
    return (
      <div>
        {(
          <div style={{ maxWidth: 768 }}>
            <Cropper
              ref={cropperRef}
              src={'https://static9.depositphotos.com/1218074/1197/i/950/depositphotos_11979762-stock-photo-photographer-with-tripod-and-dslr.jpg'}
              style={{ height: 400, width: '100%' }}
              aspectRatio={this.state.ratio}
              guides={true}
              scale={1}
              minCropBoxWidth={this.state.cropWidth}
              minCropBoxHeight={this.state.cropHeight}
              viewMode={2}
              crop={this.crop}
              cropBoxResizable={true}
            />

            <button
            className='bg-primary p-2'
              onClick={() => {
                this.setRatio({ width: 1, height: 1, name: '1:1' });
              }}
            >
              1:1
            </button>
            <button
            className='bg-primary p-2'
              onClick={() => {
                this.setRatio({ width: 4, height: 3, name: '4:3' });
              }}
            >
              4:3
            </button>
            <button
            className='bg-primary p-2'
              onClick={() => {
                this.setRatio({ width: 16, height: 9, name: '16:9' });
              }}
            >
              16:9
            </button>
           
            <p>
              Crop size: {Math.round(this.state.cropWidth)} /{' '}
              {Math.round(this.state.cropHeight)}
              <br />
              {this.state.cropWidth < 1920 &&
                this.state.cropHeight < 500 &&
                this.state.ratio === 1920 / 500 && (
                  <b style={{ color: 'red' }}>
                    This image is too small for cover
                  </b>
                )}
              {this.state.cropWidth < 400 &&
                this.state.cropHeight < 400 &&
                this.state.ratio === 1 / 1 && (
                  <b style={{ color: 'red' }}>
                    This image is too small for avatar
                  </b>
                )}
            </p>
          </div>
        )}
        
      </div>
    );
  }
}

export default CropperImageFile;