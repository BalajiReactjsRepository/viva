import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Form, InputGroup } from "react-bootstrap";
import { FaSearch, FaVideo, FaBook, FaUser, FaHome } from "react-icons/fa";
import { getUpcomingStreams } from "../utils/UpcomingStreamsApi";
import moment from "moment";
import { Link } from "react-router-dom";

import "./CustomStyles.css";

const Dashboard = () => {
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
  const truncateText = (text, limit) => {
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  const formattedTime = (date) => moment(date, "HH:mm:ss").format("hh:mm A");
  const formatDate = (date) => {
    return moment(date).isSame(moment(), "day")
      ? "Today"
      : moment(date).format("DD MMM YYYY");
  };

  return (
    <div className='dashboard-page'>
      <Container className='px-4 py-4'>
        <Row className='align-items-center hero-section mb-5'>
          <Col lg={7}>
            <h5 className='welcome-title'>Hello, Dr. Sunil</h5>

            <p className='date-text'>02 Feb, 2026</p>

            <InputGroup className='search-box mt-4'>
              <InputGroup.Text>
                <FaSearch />
              </InputGroup.Text>

              <Form.Control placeholder='Search with stream title' />
            </InputGroup>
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

              {/* <Col lg={4} md={12}>
            <Card className='schedule-card h-100'>
              <Card.Body>
                <div className='d-flex justify-content-between align-items-start mb-3'>
                  <h3>Schedule a Stream</h3>

                </div>

                <p>
                  Set up your live session and connect with students through
                  live teaching and discussions.
                </p>
              </Card.Body>
            </Card>
          </Col> */}
            </Row>
          </>
        )}

        {/* LIBRARY */}
        <div className='section-header mb-4'>
          <h6>Library</h6>

          <Link className='view' to='/library'>
            View All
          </Link>
        </div>

        <Row className='g-4'>
          {[1, 2, 3].map((item) => (
            <Col lg={3} md={6} key={item}>
              <Card className='library-card' style={{ width: "16rem" }}>
                <div className='library-image'>
                  <img
                    src='https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=1200&auto=format&fit=crop'
                    alt='doctor'
                  />
                </div>

                <Card.Body>
                  <span className='fw-semibold d-block mb-0'>
                    Stress, Anxiety & Mental Wellness
                  </span>

                  <small className='meta-text'>
                    49:32 | 400 Views | 12 Jan, 2026
                  </small>

                  <p className='fw-bold fs-5 mb-0'>Dr. Rahul Verma</p>

                  <span>Psychiatrist</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* MOBILE BOTTOM NAV */}
      <div className='mobile-bottom-nav d-lg-none'>
        <div>
          <FaHome />
          <span>Home</span>
        </div>

        <div>
          <FaVideo />
          <span>Live Stream</span>
        </div>

        <div>
          <FaBook />
          <span>Library</span>
        </div>

        <div>
          <FaUser />
          <span>Profile</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
