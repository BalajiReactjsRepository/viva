import React, { useEffect, useMemo, useState } from "react";
import { Container, Row, Col, Card, Form } from "react-bootstrap";
import { FiSearch } from "react-icons/fi";
import streamingImg from "../Assets/streamingImg.png";
import "./CustomStyles.css";
import { useNavigate } from "react-router-dom";
import { getLibraryData } from "../utils/LibrariesApi";
import moment from "moment";

const Library = () => {
  const [libraryData, setLibraryData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const navigate = useNavigate();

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

  // DEBOUNCE
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredVideos = useMemo(() => {
    return libraryData.filter((video) => {
      const value = debouncedSearch?.toLowerCase() || "";

      return video?.title?.toLowerCase()?.includes(value);
    });
  }, [debouncedSearch, libraryData]);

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
    <>
      <Container className='library-wrapper py-4 px-5'>
        {/* HEADER */}
        <div className='d-flex justify-content-between align-items-center mb-4'>
          <div>
            <h6 className='mb-1'>Library</h6>

            <p className='text-muted mb-0'>
              Explore all uploaded learning videos
            </p>
          </div>

          <div className='search-box d-flex align-items-center'>
            <FiSearch className='search-icon' />

            <Form.Control
              type='text'
              placeholder='Search by title'
              className='border-0 shadow-none'
              value={search}
              maxLength={20}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* VIDEO LIST */}
        <Row className='g-4'>
          {filteredVideos.length > 0 ? (
            filteredVideos.map((video) => (
              <Col lg={4} key={video.id}>
                <Card
                  className='library-card border-0 h-100'
                  onClick={() =>
                    navigate(`/video-streaming/${video.id}`, {
                      state: {
                        video: video.video_url,
                        description: video.description,
                        duration: video.duration,
                        title: video.title,
                        date: video.created_at,
                      },
                    })
                  }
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
                          {formattedTime(video.duration)} | {video.views} |{" "}
                          {formatDate(video.created_at)}
                        </p>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))
          ) : (
            <p className='d-flex justify-content-center align-items-center'>
              No Videos Available
            </p>
          )}
        </Row>
      </Container>
    </>
  );
};

export default Library;
