import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { getUpcomingStreams } from "../utils/UpcomingStreamsApi";
import streamingImg from "../Assets/streamingImg.png";
import moment from "moment";
import { Link } from "react-router-dom";
import { getLibraryData } from "../utils/LibrariesApi";

import "./CustomStyles.css";

const Dashboard = () => {
  const [libraryData, setLibraryData] = useState([]);
  const [streamsData, setStreams] = useState([]);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    const fetchStreams = async () => {
      try {
        setLoading(true);

        const res = await getLibraryData();
        // console.log(res?.data, "libraryyyyyyy");
        const response = res?.data || [];
        setLibraryData(response);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStreams();
  }, []);

  const truncateText = (text, limit) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  const formattedTime = (date) => moment(date, "HH:mm:ss").format("hh:mm A");
  const formattedTime2 = (seconds) => {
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

  const userName = localStorage.getItem("userName");

  return (
    <div className='dashboard-page'>
      <Container className='px-4 py-4'>
        <Row className='align-items-center hero-section mb-5'>
          <Col lg={7}>
            <h5 className='welcome-title'>Hello, Dr. {userName}</h5>

            <p className='date-text'>{moment().format("DD MMM, YYYY")}</p>

            {/* <InputGroup className='search-box mt-4'>
              <InputGroup.Text>
                <FaSearch />
              </InputGroup.Text>

              <Form.Control placeholder='Search with stream title' />
            </InputGroup> */}
          </Col>

          <Col lg={5} className='mt-4 mt-lg-0'>
            <div className='hero-banner'>
              <div>
                <h5>Medical Learning Platform</h5>

                <p>
                  Live streams, academic sessions, and expert doctor
                  discussions.
                </p>
              </div>
            </div>
          </Col>
        </Row>

        {/* UPCOMING STREAMS */}
        {streamsData?.length > 0 && (
          <>
            <div className='section-header mb-4'>
              <h6>Upcoming Streams</h6>

              <Link variant='link' className='view' to='/upcoming-streams'>
                View All
              </Link>
            </div>

            <Row className='g-4 mb-5'>
              {streamsData?.slice(0, 3).map((stream) => (
                <Col lg={4} md={6} key={stream?.id}>
                  <Link
                    to={`/stream-details/${stream?.doctor_id}`}
                    style={{
                      textDecoration: "none",
                    }}
                  >
                    <Card className='stream-card orange-card'>
                      <Card.Body>
                        <span className='stream-day'>
                          {formatDate(stream?.stream_date)}
                        </span>

                        <p className='stream-time'>
                          {formattedTime(stream?.start_time)} -{" "}
                          {formattedTime(stream?.end_time)}
                        </p>

                        <p className='stream-title'>
                          {truncateText(stream?.title, 60)}
                        </p>
                      </Card.Body>
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
          </>
        )}

        {libraryData?.length > 0 && (
          <>
            {/* LIBRARY */}
            <div className='section-header mb-4'>
              <h6>Library</h6>

              <Link className='view' to='/library'>
                View All
              </Link>
            </div>

            <Row className='g-4'>
              {libraryData?.slice(0, 3).map((video) => (
                <Col md={4} key={video.id}>
                  <Link
                    to={`/video-streaming/${video.id}`}
                    state={{
                      video: video.video_url,
                      description: video.description,
                    }}
                    style={{
                      textDecoration: "none",
                    }}
                  >
                    <Card
                      className='library-card border-0 h-100'
                      style={{ cursor: "pointer" }}
                    >
                      <Row className='g-0 align-items-center'>
                        <Col md={5}>
                          <img
                            src={streamingImg}
                            alt='video'
                            className='library-streaming-image'
                          />
                        </Col>

                        <Col md={7}>
                          <Card.Body>
                            <h5 className='video-title'>{video.title}</h5>

                            <p className='video-meta mb-0'>
                              {formattedTime2(video.duration)} | {video.views} |{" "}
                              {formatDate(video.created_at)}
                            </p>
                          </Card.Body>
                        </Col>
                      </Row>
                    </Card>
                  </Link>
                </Col>
              ))}
            </Row>
          </>
        )}
      </Container>
    </div>
  );
};

export default Dashboard;
