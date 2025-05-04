import React, { useEffect, useRef, useState } from "react";

const VoiceRecorder = ({ setAudioBlob }) => {
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const audioChunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunks.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(audioChunks.current, { type: "audio/webm" });
        setAudioBlob(blob);
        audioChunks.current = [];
      };

      recorder.start();
      setMediaRecorder(recorder);
      setRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone access denied.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorder) {
      mediaRecorder.stop();
      setRecording(false);
    }
  };

  return (
    <div className="form-group mb-3">
      <label><strong>Record Voice Message</strong></label>
      <div className="d-flex align-items-center">
        {!recording && (
          <button type ="button" className="btn btn-sm btn-success me-2" onClick={startRecording}>
            Start Recording
          </button>
        )}
        {recording && (
          <button type=" button" className="btn btn-sm btn-warning me-2" onClick={stopRecording}>
            Stop Recording
          </button>
        )}
      </div>
    </div>
  );
};

export default VoiceRecorder;
