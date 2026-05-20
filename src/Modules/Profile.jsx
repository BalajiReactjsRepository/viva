import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { FiChevronRight, FiCamera } from "react-icons/fi";
import { onErrorHandler, onSuccess } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";
import { useNavigate } from "react-router-dom";
import "./CustomStyles.css";

const Profile = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      fullName: "Dr. Rahul Sharma",
      email: "rahul.sharma.pg@vivaapp.in",
      mobile: "9876543210",
      otp: "",
    },
  });

  const [profileImage, setProfileImage] = useState();

  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("userId");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchDetails = () => {
      apiCaller({
        apiCall: () => api.get(`${ENDPOINTS.PROFILE_DETAILS}/${userId}`),

        onSuccess: (response) => {
          console.log(response);
        },

        onError: (err) => {
          onErrorHandler(err, navigate);
        },

        setLoading,
      });
    };
    fetchDetails();
  }, []);

  const handleProfileImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // instant preview
    const imagePreview = URL.createObjectURL(file);

    setProfileImage(imagePreview);

    // auto upload
    const formData = new FormData();

    formData.append("avatar", file);

    apiCaller({
      apiCall: () =>
        api.post(`${ENDPOINTS.PROFILE_IMAGE}/${userId}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }),

      onSuccess: () => {
        onSuccess({
          message: "Profile image updated successfully",
        });
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  const onSubmit = (data) => {
    const { fullName, email, mobile, otp } = data;
    console.log(profileImage, "profile");
    const formData = new FormData();
    formData.append("fullName", fullName);

    apiCaller({
      apiCall: () => api.post(`${ENDPOINTS.PROFILE_IMAGE}/${userId}`),

      onSuccess: (response) => {
        reset();
        onSuccess({ message: response?.message });
        // navigate("/dashboard");
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  return (
    <div className='profile-page'>
      <Container>
        <Row className='justify-content-center'>
          <Col lg={8}>
            {/* Top Card */}
            <Card className='profile-summary-card'>
              <Card.Body>
                <div className='doctor-info'>
                  <div className='doctor-left'>
                    <img
                      src={profileImage}
                      alt='doctor'
                      className='doctor-image'
                    />

                    <div>
                      <h4 className='doctor-name'>{watch("fullName")}</h4>

                      <p className='doctor-phone'>{watch("mobile")}</p>
                    </div>
                  </div>
                </div>

                <hr />

                <div className='stream-summary'>
                  <h5>Streaming Summary</h5>

                  <Row>
                    <Col xs={6}>
                      <div className='summary-box'>
                        <h2>34</h2>
                        <p>Streams</p>
                      </div>
                    </Col>

                    <Col xs={6}>
                      <div className='summary-box text-end'>
                        <h2>54K</h2>
                        <p>Participants</p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Card.Body>
            </Card>

            {/* Edit Profile Card */}
            <Card className='edit-profile-card'>
              <Card.Body>
                <div className='profile-image-wrapper'>
                  <img
                    src={profileImage}
                    alt='doctor'
                    className='profile-image'
                  />

                  <label className='camera-btn'>
                    <FiCamera />

                    <input
                      type='file'
                      accept='image/*'
                      hidden
                      onChange={handleProfileImage}
                    />
                  </label>
                </div>

                <Form onSubmit={handleSubmit(onSubmit)}>
                  <Form.Group className='mb-4'>
                    <Form.Label>Full Name</Form.Label>

                    <Form.Control
                      type='text'
                      placeholder='Enter Full Name'
                      {...register("fullName", {
                        required: "Full Name is required",
                      })}
                    />

                    <small className='text-danger'>
                      {errors.fullName?.message}
                    </small>
                  </Form.Group>
                  <Form.Group className='mb-4'>
                    <Form.Label>Email Address</Form.Label>

                    <Form.Control
                      type='email'
                      placeholder='Enter Email'
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Invalid Email",
                        },
                      })}
                    />

                    <small className='text-danger'>
                      {errors.email?.message}
                    </small>
                  </Form.Group>
                  <Row>
                    <Col lg={8}>
                      <Form.Group className='mb-4'>
                        <Form.Label>Mobile Number</Form.Label>

                        <Form.Control
                          type='text'
                          placeholder='Enter Mobile Number'
                          {...register("mobile", {
                            required: "Mobile Number is required",
                            pattern: {
                              value: /^[0-9]{10}$/,
                              message: "Enter valid 10 digit mobile number",
                            },
                          })}
                        />

                        <small className='text-danger'>
                          {errors.mobile?.message}
                        </small>
                      </Form.Group>
                    </Col>

                    <Col lg={4} className='d-flex align-items-center'>
                      <Button type='button' className='otp-btn'>
                        Get OTP
                      </Button>
                    </Col>
                  </Row>
                  <Form.Group className='mb-4'>
                    <Form.Label>OTP</Form.Label>

                    <Form.Control
                      type='text'
                      placeholder='Enter OTP'
                      {...register("otp", {
                        required: "OTP is required",
                        minLength: {
                          value: 3,
                          message: "OTP should be minimum 3 digits",
                        },
                      })}
                    />

                    <small className='text-danger'>{errors.otp?.message}</small>
                  </Form.Group>

                  <Button
                    type='submit'
                    className='start-btn mt-4 btn btn-primary'
                  >
                    Save Changes
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;
