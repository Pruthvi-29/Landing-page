import React from 'react';
import Lottie from 'lottie-react';
import animData from '../lottie/Scooter Wheelie Icon.json';

export default function LottieShow(){
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div style={{width:320, height:320}}>
        <Lottie animationData={animData} loop={true} />
      </div>
    </div>
  )
}
