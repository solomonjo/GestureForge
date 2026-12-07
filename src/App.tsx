import { useState, useEffect } from 'react';
import { startCamera, stopCamera } from './services/cameraService';
import { WebcamDisplay } from './components/WebcamDisplay';
import './App.css'

function App() {
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    let cancelled = false;
    let activeStream: MediaStream | null = null;

    async function initialiseCamera() {
      try {
        // request camera stream
        const cameraStream = await startCamera();

        // if cancelled, stop the acquired stream and return early
        if (cancelled) {
          stopCamera(cameraStream);
          return;
        }

        // otherwise, retain the stream in activeStream and update the React state
        activeStream = cameraStream;
        setStream(activeStream);
      } catch (error) {
        console.error('Failed to initialise camera:', error);
      }
    }
    initialiseCamera();

    return () => {
      // set cancelled to true
      cancelled = true;

      // if active stream exists, stop it
      if (activeStream) {
        stopCamera(activeStream);
      }
    };
  }, []);

  return (
    <main className='container'>
      <h1>GestureForge</h1>
      <p>Real-time hand tracking and gesture recognition</p>
      <p className='status'>Development in progress</p>
      <WebcamDisplay stream={stream} />
    </main>
  )
}

export default App
