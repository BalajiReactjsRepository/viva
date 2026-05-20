import React, { useEffect, useRef, useState } from "react";
import template from "../Assets/template.jpg";
import { useNavigate, useParams } from "react-router-dom";
import { ENDPOINTS } from "../api/endpoints";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import "./playVideoPage.css";

const VideoPage = () => {
  const [videoData, setVideoData] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const [isPortrait, setIsPortrait] = useState(
    window.innerHeight > window.innerWidth,
  );

  const { id } = useParams();

  const navigate = useNavigate();

  const containerRef = useRef(null);

  // detect orientation
  useEffect(() => {
    const handleResize = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // landscape only for mobile devices
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      enterLandscapeMode();
    }
  }, []);

  const enterLandscapeMode = async () => {
    try {
      const container = containerRef.current;

      // fullscreen whole page
      if (container?.requestFullscreen) {
        await container.requestFullscreen();
      }

      // rotate screen
      if (window.screen.orientation?.lock) {
        await window.screen.orientation.lock("landscape");
      }
    } catch (err) {
      console.error("Landscape mode failed:", err);
    }
  };

  const fetchVideos = () => {
    apiCaller({
      apiCall: () => api.get(`${ENDPOINTS.VIDEO}/${id}`),

      onSuccess: (data) => {
        setVideoData(data?.data || null);
      },
    });
  };

  useEffect(() => {
    fetchVideos();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // if (!loading && !videoData) {
  //   return (
  //     <p className='vh-100 d-flex justify-content-center align-items-center'>
  //       Video not found
  //     </p>
  //   );
  // }

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      // setDownloadProgress(0);

      const response = await api.get(`${ENDPOINTS.VIDEO_DOWNLOAD}/${id}`, {
        responseType: "blob",
        timeout: 0,

        // onDownloadProgress: (progressEvent) => {
        //   if (!progressEvent.total) return;

        //   // const percent = Math.round(
        //   //   (progressEvent.loaded * 100) / progressEvent.total,
        //   // );

        //   // setDownloadProgress(percent);
        // },
      });

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${videoData?.doctor_name || "video"}.mp4`;

      document.body.appendChild(a);
      a.click();
      a.remove();

      window.URL.revokeObjectURL(url);

      // setDownloadProgress(100);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setIsDownloading(false);

      // setTimeout(() => setDownloadProgress(0), 800);
    }
  };

  return (
    <div ref={containerRef} className='poster-wrapper'>
      {/* ROTATE MESSAGE ONLY ON MOBILE */}
      {window.innerWidth < 768 && isPortrait && (
        <div className='rotate-message'>
          Rotate device for better experience
        </div>
      )}

      <div className='poster-container'>
        {/* TEMPLATE IMAGE */}
        <picture>
          <img src={template} alt='poster' className='poster-img' />
        </picture>

        {/* VIDEO FRAME */}
        <div className='video-frame'>
          <video
            src={videoData?.video_url}
            controls
            autoPlay
            muted
            playsInline
            className='video-player'
          />
        </div>

        <div className='doctor-name'>{videoData?.doctor_name}</div>
      </div>

      <div className='action-bar d-flex align-items-center gap-2'>
        <button className='back-btn' onClick={() => navigate(-1)}>
          ← Back
        </button>
        <button className='share-btn' onClick={handleDownload}>
          {isDownloading ? "Downloading ..." : "Download"}
        </button>
      </div>
    </div>
  );
};

export default VideoPage;
