import { memo } from 'react';
import Box from '@mui/material/Box';

function FuseSplashScreen() {
  return (
    <div id="fuse-splash-screen" className='bg-white'>
      <div className="logo">
        <img  src="assets/images/logo/Logo.png" alt="logo" />
      </div>
    </div>
  );
}

export default memo(FuseSplashScreen);
