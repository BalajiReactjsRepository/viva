import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import moment from "moment";
import { getUpcomingStreams } from "../utils/UpcomingStreamsApi";
import "./CustomStyles.css";
import Loader from "../utils/Loader";

const colors = ["orange-card", "purple-card"];

const UpcomingStreams = () => {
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

  console.log(streamsData, "kkkkkkkkk");

  return (
    <Container>
      <Row className='g-4 mb-5'>
        <h6>Upcoming Streams</h6>

        {loading ? (
          <div className='d-flex justify-content-center align-items-center'>
            <Loader />
          </div>
        ) : streamsData?.length > 0 ? (
          streamsData.map((details) => (
            <Col lg={4} md={6} key={details?.doctor_id}>
              <Link
                to={`/stream-details/${details?.doctor_id}`}
                style={{
                  textDecoration: "none",
                }}
              >
                <Card
                  className={`stream-card ${
                    colors[Math.floor(Math.random() * colors.length)]
                  }`}
                >
                  <Card.Body>
                    {/* TOP */}
                    <div className='d-flex justify-content-between'>
                      <div>
                        <p className='mb-1 fw-medium'>
                          {formatDate(details?.stream_date)}
                        </p>

                        <small>
                          {formattedTime(details?.start_time)} -{" "}
                          {formattedTime(details?.end_time)}
                        </small>
                      </div>
                    </div>

                    {/* TITLE */}
                    <span className='d-block fw-semibold mt-1'>
                      {truncateText(details?.title, 60)}
                    </span>

                    {/* DOCTOR */}
                    <div className='d-flex align-items-center gap-2 mt-1'>
                      <img
                        src={details?.doctor_profile_image}
                        alt='doctor'
                        className='doctor-img'
                      />

                      <div>
                        <p className='mb-0 fw-semibold'>
                          {details?.doctor_name}
                        </p>

                        <small>{details?.specialization}</small>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Link>
            </Col>
          ))
        ) : (
          <p className='d-flex justify-content-center align-items-center'>
            No Streamings Available
          </p>
        )}
      </Row>
    </Container>
  );
};

export default UpcomingStreams;
