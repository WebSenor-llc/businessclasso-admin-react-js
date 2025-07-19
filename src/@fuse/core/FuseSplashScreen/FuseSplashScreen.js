import { memo } from 'react';
import Box from '@mui/material/Box';

function FuseSplashScreen() {
  return (
    <div id="fuse-splash-screen" className='bg-white'>
      <div className="logo">
        <img  src="assets/images/logo/splash-logo.jpg" className="w-[50%] m-auto" />
      </div>
    </div>
  );
}

export default memo(FuseSplashScreen);
