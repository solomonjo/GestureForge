const constraints: MediaStreamConstraints = {
    video: true,
    audio: false
};

export async function startCamera(): Promise<MediaStream> {
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    return stream;
}

export function stopCamera(stream: MediaStream): void {
    stream.getTracks().forEach(track => track.stop());
}