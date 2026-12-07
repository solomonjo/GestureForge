import { useRef, useEffect } from 'react';

interface WebcamDisplayProps {
    stream: MediaStream | null;
}

export function WebcamDisplay({ stream }: WebcamDisplayProps) {
    // Create video reference
    const videoRef = useRef<HTMLVideoElement>(null);

    // Synchronise video source using useEffect
    useEffect(() => {
        if (videoRef.current !== null) {
            videoRef.current.srcObject = stream;
        }
    }, [stream])

    return (
        <video ref={videoRef} autoPlay muted playsInline className='webcam-display' />
    )
}