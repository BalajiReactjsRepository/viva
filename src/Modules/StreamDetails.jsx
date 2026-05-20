import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { getUpcomingStreams } from "../utils/UpcomingStreamsApi";
import { FiRadio, FiCalendar } from "react-icons/fi";
import moment from "moment";
import "./CustomStyles.css";
import { useNavigate, useParams } from "react-router-dom";
import { onErrorHandler } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";

const StreamDetails = () => {
  const [streamsData, setStreams] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { id: doctorId } = useParams();

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        setLoading(true);

        const data = await getUpcomingStreams();
        const res = data?.streams;
        setStreams(res);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStreams();
  }, []);

  const streaming = (endpoint, streamId) => {
    apiCaller({
      apiCall: () =>
        api.post(`${ENDPOINTS.STREAMING}/${streamId}/${endpoint}`, {}),

      onSuccess: (response) => {
        console.log(response);
        const streamData = response?.data?.zoom_details;
        // Zoom meeting link
        const meetingLink = streamData?.meeting_link;
        // open zoom
        window.open(meetingLink, "_blank");
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  const streamDetails = streamsData?.find(
    (each) => String(each?.doctor_id) === String(doctorId),
  );

  const truncateText = (text = "", limit) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  const formattedTime = (date) => moment(date, "HH:mm:ss").format("hh:mm A");
  const formatDate = (date) => {
    return moment(date).isSame(moment(), "day")
      ? "Today"
      : moment(date).format("DD MMM YYYY");
  };

  const {
    id: streamId,
    doctor_name,
    title,
    description,
    stream_date,
    start_time,
    end_time,
    specialization,
    doctor_profile_image,
  } = streamDetails || {};
  return (
    <Container className='webapp-bg py-4'>
      <div className='webapp-container'>
        {/* Header */}
        {/* <div className='topbar'>
          <div className='d-flex align-items-center'>
            <Button variant='light' className='back-btn'>
              <FiArrowLeft size={22} />
            </Button> */}

        <h6 className='mb-0'>Stream Details</h6>
        {/* </div>
        </div> */}

        {/* Main Layout */}
        <Row className='g-4 mt-2'>
          {/* Left Section */}
          <Col lg={8}>
            <Card className='stream-banner border-0 text-white'>
              <Card.Body className='banner-body'>
                <div className='live-pill'>
                  <FiRadio className='me-2 live-icon' />
                  300 Watching
                </div>

                <div>
                  <h6 className='my-2'>{truncateText(title, 60)}</h6>

                  <p className='stream-subtitle'>{truncateText(title, 60)}</p>
                </div>
              </Card.Body>
            </Card>

            {/* Description */}
            <Card className='content-card border-0 mt-4'>
              <Card.Body>
                <p className='section-title fs-5 fw-semibold'>Description</p>

                <p className='section-text'>{truncateText(description, 200)}</p>
              </Card.Body>
            </Card>
          </Col>

          {/* Right Section */}
          <Col lg={4}>
            {/* Doctor */}
            <Card className='side-card border-0'>
              <Card.Body>
                <div className='doctor-box'>
                  <div className='doctor-avatar'>
                    <img
                      src={doctor_profile_image}
                      alt='doctor'
                      className='doctor-img'
                    />
                  </div>

                  <div>
                    <h6 className='mb-1'>{doctor_name}</h6>

                    <p className='text-muted mb-0'>{specialization}</p>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Schedule */}
            <Card className='side-card border-0 mt-4'>
              <Card.Body>
                <div className='d-flex align-items-center mb-3'>
                  <FiCalendar className='me-2' />
                  <p className='mb-0 fs-5 fw-semibold'>Streaming Details</p>
                </div>

                <div className='schedule-box'>
                  <p className='fw-semibold mb-0'>{formatDate(stream_date)}</p>

                  <p className='mb-0 text-muted'>
                    {formattedTime(start_time)} - {formattedTime(end_time)}
                  </p>
                </div>
              </Card.Body>
            </Card>

            {/* Buttons */}
            <Button
              className='start-btn mt-4'
              onClick={() => streaming("start", streamId)}
            >
              Start Streaming
            </Button>

            <Button
              variant='light'
              className='edit-btn mt-3'
              onClick={() => navigate(`/edit-stream/${streamId}`)}
            >
              Edit Stream
            </Button>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default StreamDetails;
