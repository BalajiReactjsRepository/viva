import React, { useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

import { FiCamera } from "react-icons/fi";

import {
  onErrorHandler,
  onSuccess as showSuccess,
} from "../utils/ErrorHandler";

import { apiCaller } from "../api/apiCaller";

import api from "../api/axiosConfig";

import { ENDPOINTS } from "../api/endpoints";

import { useNavigate } from "react-router-dom";

import { FaCircleUser } from "react-icons/fa6";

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
      fullName: "",
      email: "",
      mobile: "",
      otp: "",
    },
  });

  const [profileImage, setProfileImage] = useState("");

  const [loading, setLoading] = useState(false);

  const userId = localStorage.getItem("userId");

  const navigate = useNavigate();

  const mobileValue = watch("mobile");

  // FETCH PROFILE DETAILS
  useEffect(() => {
    const fetchDetails = () => {
      apiCaller({
        apiCall: () => api.get(`${ENDPOINTS.PROFILE_DETAILS}/${userId}`),

        onSuccess: (response) => {
          const data = response?.data || {};
          console.log(data, "profile details");
          reset({
            fullName: data?.full_name || "",
            email: data?.email || "",
            mobile: data?.mobile || "",
            otp: "",
          });

          setProfileImage(data?.profile_image || "");
        },

        onError: (err) => {
          onErrorHandler(err, navigate);
        },

        setLoading,
      });
    };

    fetchDetails();
  }, [reset, userId, navigate]);

  // PROFILE IMAGE UPLOAD
  const handleProfileImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // INSTANT PREVIEW
    const imagePreview = URL.createObjectURL(file);

    setProfileImage(imagePreview);

    // FORM DATA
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
        showSuccess({
          message: "Profile image updated successfully",
        });
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  // GET OTP
  const handleGetOtp = () => {
    if (mobileValue?.length !== 10) {
      return;
    }

    const payload = {
      mobile: mobileValue,
    };

    apiCaller({
      apiCall: () => api.post(ENDPOINTS.GET_OTP, payload),

      onSuccess: (response) => {
        showSuccess({
          message: response?.message || "OTP sent successfully",
        });
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  // SUBMIT PROFILE
  const onSubmit = (data) => {
    const payload = {
      full_name: data.fullName,
      email: data.email,
      mobile: data.mobile,
      otp: data.otp,
    };

    apiCaller({
      apiCall: () => api.post(ENDPOINTS.EDIT_PROFILE, payload),

      onSuccess: (response) => {
        showSuccess({
          message: response?.message || "Profile updated successfully",
        });
        if (response?.status === 200) {
          navigate("/dashboard");
        }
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
            {/* PROFILE SUMMARY */}
            <Card className='profile-summary-card'>
              <Card.Body>
                <div className='doctor-info'>
                  <div className='doctor-left'>
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt='profile'
                        className='doctor-image'
                      />
                    ) : (
                      <FaCircleUser className='doctor-image' />
                    )}

                    <div>
                      <h4 className='doctor-name'>{watch("fullName")}</h4>

                      <p className='doctor-phone'>{watch("mobile")}</p>
                    </div>
                  </div>
                </div>

                <hr />

                {/* STREAM SUMMARY */}
                <div className='stream-summary'>
                  <h5>Streaming Summary</h5>

                  <Row>
                    <Col xs={6}>
                      <div className='summary-box'>
                        <h2>0</h2>

                        <p>Streams</p>
                      </div>
                    </Col>

                    <Col xs={6}>
                      <div className='summary-box text-end'>
                        <h2>0</h2>

                        <p>Participants</p>
                      </div>
                    </Col>
                  </Row>
                </div>
              </Card.Body>
            </Card>

            {/* EDIT PROFILE */}
            <Card className='edit-profile-card'>
              <Card.Body>
                {/* PROFILE IMAGE */}
                <div className='profile-image-wrapper'>
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt='profile'
                      className='profile-image'
                    />
                  ) : (
                    <FaCircleUser className='profile-image' />
                  )}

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

                {/* FORM */}
                <Form onSubmit={handleSubmit(onSubmit)}>
                  {/* FULL NAME */}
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

                  {/* EMAIL */}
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

                  {/* MOBILE + OTP */}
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
                      <Button
                        type='button'
                        className='otp-btn'
                        onClick={handleGetOtp}
                      >
                        Get OTP
                      </Button>
                    </Col>
                  </Row>

                  {/* OTP */}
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

                  {/* SUBMIT */}
                  <Button
                    type='submit'
                    className='start-btn mt-4 btn btn-primary'
                    disabled={loading}
                  >
                    {loading ? "Saving..." : "Save Changes"}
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
