import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import "./CustomStyles.css";

const VideoStreaming = () => {
  const location = useLocation();

  const videoData = location.state;

  const [loading, setLoading] = useState(false);

  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetchDetails = () => {
      apiCaller({
        apiCall: () => api.get(`${ENDPOINTS.COMMENTS}/${1}/comments`),

        onSuccess: (response) => {
          setComments(response?.data || []);
        },

        setLoading,
      });
    };

    fetchDetails();
  }, []);

  const formattedTime = (seconds) => {
    const mins = Math.floor(seconds / 60);

    const secs = seconds % 60;

    if (mins > 0) {
      return `${mins} min ${secs} sec`;
    }

    return `${secs} sec`;
  };

  const formatDate = (date) => {
    return moment(date).isSame(moment(), "day")
      ? "Today"
      : moment(date).format("DD MMM YYYY");
  };

  return (
    <Container fluid className='videostream-stream-page py-4 px-lg-5 px-3'>
      <Row className='g-4'>
        {/* LEFT SIDE VIDEO */}
        <Col lg={8}>
          <Card className='videostream-card border-0 shadow-sm h-100'>
            <Card.Body>
              {/* TITLE */}
              <div className='mb-3'>
                <h2 className='videostream-heading'>{videoData?.title}</h2>

                <p className='videostream-meta'>
                  {formattedTime(videoData?.duration)} • {videoData?.views} •{" "}
                  {formatDate(videoData?.date)}
                </p>
              </div>

              {/* VIDEO */}
              <div className='videostream-wrapper'>
                <video
                  controls
                  autoPlay
                  width='100%'
                  src={videoData?.video}
                  className='videostream-player'
                />
              </div>

              {/* DESCRIPTION */}
              <div className='videostream-description mt-4'>
                <h6>Description</h6>

                <p>
                  {videoData?.description ||
                    "No description provided for this video."}
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* RIGHT SIDE DISCUSSION */}
        <Col lg={4}>
          <Card className='comment-card border-0 shadow-sm'>
            <Card.Body>
              {/* HEADER */}
              <div className='discussion-header'>
                <h5 className='mb-1'>Doctor Discussion</h5>

                <p className='discussion-subtitle'>
                  Questions, doubts & notes shared by students
                </p>
              </div>

              {/* COMMENTS */}
              <div className='comments-scroll'>
                {comments.length > 0 ? (
                  comments.map((item) => (
                    <div className='modern-comment-card' key={item.id}>
                      {/* STUDENT MESSAGE */}
                      <div className='student-message-section'>
                        <div className='message-header'>
                          <div className='d-flex align-items-center gap-2'>
                            {/* AVATAR */}
                            <div className='user-avatar'>
                              {item.student_name?.charAt(0)}
                            </div>

                            {/* NAME + DATE */}
                            <div>
                              <h6 className='comment-user-name'>
                                {item.student_name}
                              </h6>

                              <small className='comment-time-text'>
                                {moment(item.created_at).fromNow()}
                              </small>
                            </div>
                          </div>
                        </div>

                        {/* STUDENT COMMENT */}
                        <div className='message-body'>
                          <p className='comment-user-text'>{item.comment}</p>
                        </div>
                      </div>

                      {/* ADMIN REPLY */}
                      {item.admin_reply && (
                        <div className='admin-reply-section'>
                          <div className='admin-reply-header'>
                            <div className='admin-avatar'>A</div>

                            <div>
                              <h6 className='admin-name'>Admin</h6>

                              <small className='comment-time-text'>
                                {item.replied_at
                                  ? moment(item.replied_at).fromNow()
                                  : ""}
                              </small>
                            </div>
                          </div>

                          {/* ADMIN MESSAGE */}
                          <div className='admin-reply-body'>
                            <p className='admin-reply-text'>
                              {item.admin_reply}
                            </p>
                          </div>

                          {/* ATTACHMENT */}
                          {item.reply_attachment_url && (
                            <div className='attachment-preview'>
                              <a
                                href={item.reply_attachment_url}
                                target='_blank'
                                rel='noreferrer'
                                className='attachment-link'
                              >
                                {item.reply_attachment_url
                                  ?.split(".")
                                  ?.pop()
                                  ?.toLowerCase() === "pdf"
                                  ? "📕 View PDF"
                                  : ["doc", "docx"].includes(
                                        item.reply_attachment_url
                                          ?.split(".")
                                          ?.pop()
                                          ?.toLowerCase(),
                                      )
                                    ? "📘 View Word File"
                                    : ["ppt", "pptx"].includes(
                                          item.reply_attachment_url
                                            ?.split(".")
                                            ?.pop()
                                            ?.toLowerCase(),
                                        )
                                      ? "📙 View PPT"
                                      : "📄 View Attachment"}
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className='empty-comments'>
                    <p>No discussions available</p>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default VideoStreaming;
