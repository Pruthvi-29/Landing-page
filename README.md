MSR Groups — Landing Page (3 modes)
This project includes:
- React + Vite
- 3D showroom (react-three-fiber) with placeholder box
- Lottie animation placeholder (simple pulsing circle)
- Pseudo-3D frame sequence (12 SVG frames)
- Cinematic smoke, lens flare and reflection (basic)

How to run:
1. npm install
2. npm run dev
3. Open the local URL shown by Vite.

Notes:
- Replace the 3D box in src/components/ThreeScene.jsx with your GLTF/GLB model. Use Drei's <Gltf> or use useGLTF hook.
- Replace src/lottie/placeholder.json with your Lottie JSON for scooter animation.
- Replace files in public/assets/frames with your 360-frame images named frame-1.svg .. frame-12.svg
