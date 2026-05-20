import React from "react";
import { useState } from "react";
import Modal from "react-bootstrap/Modal";
import { FiUpload } from "react-icons/fi";
import { onSuccess } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";
import { onErrorHandler } from "./ErrorHandler";
import axios from "axios";
import { useStore } from "../store/ContextUi";

const UploadPopup = (props) => {
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const { selectedTseId } = useStore();

  const navigate = useNavigate();
  const { doctorName, doctorId, speciality, show, onClose } = props;

  const MAX_SIZE = 500 * 1024 * 1024; // 500 MB

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    if (selected.size > MAX_SIZE) {
      alert("File size should not exceed 500 MB");

      e.target.value = "";
      setFile(null);
      return;
    }
    setFile(selected);
  };

  const handleUploadVideo = async () => {
    try {
      if (!file) return;

      setLoading(true);

      // =========================================
      // STEP 1: START MULTIPART UPLOAD
      // =========================================
      const startRes = await api.post("/upload/start-upload", {
        fileName: file.name,
        contentType: file.type,
      });

      const { uploadId, key } = startRes.data;

      // =========================================
      // STEP 2: CHUNK CONFIG
      // =========================================
      const chunkSize = 20 * 1024 * 1024; // 20MB

      const totalChunks = Math.ceil(file.size / chunkSize);

      const uploadPromises = [];

      // =========================================
      // STEP 3: CREATE ALL CHUNK UPLOADS
      // =========================================
      for (let partNumber = 1; partNumber <= totalChunks; partNumber++) {
        const start = (partNumber - 1) * chunkSize;

        const end = Math.min(start + chunkSize, file.size);

        const chunk = file.slice(start, end);

        uploadPromises.push(
          (async () => {
            // =====================================
            // GET SIGNED URL
            // =====================================
            const urlRes = await api.post("/upload/get-upload-url", {
              key,
              uploadId,
              partNumber,
            });

            const signedUrl = urlRes.data.signedUrl;

            // =====================================
            // UPLOAD CHUNK TO S3
            // =====================================
            const uploadRes = await axios.put(signedUrl, chunk, {
              headers: {
                "Content-Type": file.type,
              },

              timeout: 0,

              onUploadProgress: (progressEvent) => {
                const percent = Math.round(
                  (progressEvent.loaded / progressEvent.total) * 100,
                );

                console.log(`Chunk ${partNumber}: ${percent}%`);
              },
            });

            return {
              ETag: uploadRes.headers.etag,

              PartNumber: partNumber,
            };
          })(),
        );
      }

      // =========================================
      // STEP 4: WAIT ALL CHUNKS
      // =========================================
      let parts = await Promise.all(uploadPromises);

      // =========================================
      // STEP 5: SORT PARTS
      // =========================================
      parts = parts.sort((a, b) => a.PartNumber - b.PartNumber);

      // =========================================
      // STEP 6: COMPLETE UPLOAD
      // =========================================
      const completeRes = await api.post("/upload/complete-upload", {
        key,
        uploadId,
        parts,
      });

      const videoData = completeRes.data;

      // =========================================
      // STEP 7: SAVE VIDEO DETAILS
      // =========================================
      await api.post("/video/upload", {
        doctorId,
        tseId: selectedTseId,
        video_url: videoData.fileUrl,

        video_key: videoData.key,
      });

      // =========================================
      // SUCCESS
      // =========================================
      onSuccess({
        message: "Video uploaded successfully",
      });

      setFile(null);

      onClose();

      navigate("/videos");
    } catch (err) {
      console.log(err);

      onErrorHandler(err, navigate);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    onClose();
  };

  return (
    <div>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Re-Upload Video</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className='doctor-info'>
            <h4>{doctorName}</h4>
            <p>{speciality}</p>
          </div>

          <div className='upload-box'>
            <FiUpload className='upload-icon' />

            <p className='upload-text'>Tap to Upload or Record Video</p>

            <span className='upload-subtext'>Max Size:500MB</span>
            {loading && <Loader />}

            <label className='browse-btn'>
              {file ? file?.name : "Browse Files"}
              <input
                type='file'
                accept='video/*'
                onChange={handleFileChange}
                hidden
              />
            </label>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            className='login-btn'
            onClick={handleUploadVideo}
            disabled={!file}
          >
            Submit
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UploadPopup;
