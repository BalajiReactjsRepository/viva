import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FiUpload, FiTrash2, FiFileText } from "react-icons/fi";
import { onErrorHandler, onSuccess } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import { useNavigate, useParams } from "react-router-dom";
import "./CustomStyles.css";

const EditStreaming = () => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const files = watch("files") || [];

  const { id: streamId } = useParams();
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleFiles = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const allowedTypes = [
      "application/pdf",

      "application/msword",

      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

      "application/vnd.ms-powerpoint",

      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ];

    const validFiles = selectedFiles.filter((file) =>
      allowedTypes.includes(file.type),
    );

    if (validFiles.length !== selectedFiles.length) {
      alert("Only PDF, Word, and PPT files are allowed");
      return;
    }

    if (validFiles.length + files.length > 5) {
      alert("Maximum 5 files allowed");
      return;
    }

    setValue("files", [...files, ...validFiles]);
  };

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setValue("files", updatedFiles);
  };

  const onSubmit = (data) => {
    console.log(data);
    const { title, date, fromTime, toTime, description, files } = data;
    const formdata = new FormData();
    formdata.append("title", title);
    formdata.append("description", description);
    formdata.append("stream_date", date);
    formdata.append("start_time", fromTime);
    formdata.append("end_time", toTime);
    formdata.append("file", files);

    apiCaller({
      apiCall: () => api.post(`${ENDPOINTS.STREAMING}/${streamId}`, formdata),

      onSuccess: (response) => {
        reset();
        onSuccess({ message: response?.message });
        navigate("/dashboard");
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  return (
    <div className='stream-wrapper'>
      <Container>
        <Card className='edit-stream-card'>
          <Card.Body>
            <div className='mb-4'>
              <h2 className='page-title'>Stream Details</h2>
              <p className='page-subtitle'>Add Stream Details</p>
            </div>

            <Form onSubmit={handleSubmit(onSubmit)}>
              <Row>
                <Col lg={12} className='mb-4'>
                  <Form.Group>
                    <Form.Label>Title</Form.Label>

                    <Form.Control
                      type='text'
                      placeholder='Enter title'
                      {...register("title", {
                        required: "Title is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.title?.message}
                    </small>
                  </Form.Group>
                </Col>

                <Col lg={4} className='mb-4'>
                  <Form.Group>
                    <Form.Label>Date</Form.Label>

                    <Form.Control
                      type='date'
                      {...register("date", {
                        required: "Date is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.date?.message}
                    </small>
                  </Form.Group>
                </Col>

                <Col lg={4} className='mb-4'>
                  <Form.Group>
                    <Form.Label>From Time</Form.Label>

                    <Form.Control
                      type='time'
                      {...register("fromTime", {
                        required: "From time is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.fromTime?.message}
                    </small>
                  </Form.Group>
                </Col>

                <Col lg={4} className='mb-4'>
                  <Form.Group>
                    <Form.Label>To Time</Form.Label>

                    <Form.Control
                      type='time'
                      {...register("toTime", {
                        required: "To time is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.toTime?.message}
                    </small>
                  </Form.Group>
                </Col>

                <Col lg={12} className='mb-4'>
                  <Form.Group>
                    <Form.Label>Description</Form.Label>

                    <Form.Control
                      as='textarea'
                      rows={5}
                      placeholder='Enter description'
                      {...register("description", {
                        required: "Description is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.description?.message}
                    </small>
                  </Form.Group>
                </Col>

                <Col lg={12} className='mb-4'>
                  <Form.Label>Upload Files</Form.Label>

                  <label className='upload-box'>
                    <input
                      type='file'
                      multiple
                      accept='.pdf,.doc,.docx,.ppt,.pptx'
                      hidden
                      onChange={handleFiles}
                    />

                    <div className='upload-content'>
                      <FiUpload size={22} />
                      <span>Upload Max 5 Files</span>
                    </div>
                  </label>

                  <div className='mt-3'>
                    {files.map((file, index) => (
                      <div key={index} className='file-item'>
                        <div className='file-left'>
                          <FiFileText />
                          <span>{file.name}</span>
                        </div>

                        <Button
                          type='button'
                          variant='light'
                          className='delete-btn'
                          onClick={() => removeFile(index)}
                        >
                          <FiTrash2 />
                        </Button>
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>

              <Button type='submit' className='preview-btn'>
                Submit
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default EditStreaming;
