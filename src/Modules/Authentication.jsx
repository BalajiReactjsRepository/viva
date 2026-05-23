import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useForm } from "react-hook-form";

import logo from "../Assets/logo.png";
import { onErrorHandler, onSuccess } from "../utils/ErrorHandler";
import { apiCaller } from "../api/apiCaller";
import api from "../api/axiosConfig";
import { ENDPOINTS } from "../api/endpoints";

import "./CustomStyles.css";

const Authentication = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const mobileValue = watch("mobile");

  const onSubmit = (formData) => {
    const payload = {
      mobile: formData.mobile,
      otp: formData.otp,
    };

    apiCaller({
      apiCall: () => api.post(ENDPOINTS.VERIFY_OTP, payload),

      onSuccess: (response) => {
        console.log(response);
        const token = response?.token;
        const { id, full_name } = response?.user;

        if (id) {
          localStorage.setItem("userId", id);
        }

        if (full_name) {
          localStorage.setItem("userName", full_name);
        }

        if (!token) {
          onErrorHandler("Invalid login response", navigate);
          return;
        }

        const COOKIE_KEY = process.env.REACT_APP_VIVA_TOKEN_KEY || "auth_token";

        Cookies.set(COOKIE_KEY, token, {
          expires: 1,
          // secure: true,
          // sameSite: "Strict",
        });

        navigate("/dashboard");
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  const handleGetOtp = () => {
    if (mobileValue?.length !== 10) return;

    const payload = {
      mobile: mobileValue,
    };

    apiCaller({
      apiCall: () => api.post(ENDPOINTS.GET_OTP, payload),

      onSuccess: (response) => {
        const { message } = response;
        onSuccess({ message });
      },

      onError: (err) => {
        onErrorHandler(err, navigate);
      },

      setLoading,
    });
  };

  return (
    <Container fluid className='login-wrapper'>
      <Row className='min-vh-100'>
        {/* LEFT SECTION */}
        <Col
          lg={6}
          className='d-flex align-items-center justify-content-center p-4'
        >
          <div className='w-100' style={{ maxWidth: "500px" }}>
            <img src={logo} alt='logo' className='logo mb-5' />

            <h5 className='mb-2'>Log In</h5>

            <p className='login-subtitle mb-4'>
              Welcome back! Log in to access manage the VIVA learning platform.
            </p>

            <Form onSubmit={handleSubmit(onSubmit)}>
              {/* MOBILE NUMBER */}
              <Form.Group className='mb-4'>
                <Form.Label>Mobile Number</Form.Label>

                <InputGroup>
                  <Form.Control
                    type='text'
                    placeholder='Enter Mobile Number'
                    className='custom-input border-end-0'
                    maxLength={10}
                    inputMode='numeric'
                    autoComplete='off'
                    onInput={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "");
                    }}
                    {...register("mobile", {
                      required: "Mobile number is required",

                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Mobile number must be 10 digits",
                      },
                    })}
                  />

                  <InputGroup.Text
                    className={`bg-white border-start-0 fw-semibold ${
                      mobileValue?.length === 10
                        ? "text-warning"
                        : "text-secondary"
                    }`}
                    style={{
                      cursor:
                        mobileValue?.length === 10 ? "pointer" : "not-allowed",
                    }}
                    onClick={handleGetOtp}
                  >
                    {loading ? "Sending..." : "Get OTP"}
                  </InputGroup.Text>
                </InputGroup>

                {errors.mobile && (
                  <p className='error-text mt-2'>{errors.mobile.message}</p>
                )}
              </Form.Group>

              {/* OTP */}
              <Form.Group className='mb-4'>
                <Form.Label>OTP</Form.Label>

                <Form.Control
                  type='text'
                  placeholder='Enter OTP'
                  className='custom-input'
                  maxLength={6}
                  inputMode='numeric'
                  autoComplete='off'
                  onInput={(e) => {
                    e.target.value = e.target.value.replace(/\D/g, "");
                  }}
                  {...register("otp", {
                    required: "OTP is required",

                    pattern: {
                      value: /^[0-9]{6}$/,
                      message: "OTP must be 6 digits",
                    },
                  })}
                />

                {errors.otp && (
                  <p className='error-text mt-2'>{errors.otp.message}</p>
                )}
              </Form.Group>

              {/* LOGIN BUTTON */}
              <Button
                type='submit'
                className='login-btn w-100'
                disabled={loading}
              >
                {loading ? "Please wait..." : "Log In"}
              </Button>
            </Form>
          </div>
        </Col>

        {/* RIGHT SECTION */}
        <Col
          lg={6}
          className='d-none d-lg-flex align-items-center justify-content-center p-4'
        >
          <div className='right-card w-100 d-flex align-items-end justify-content-center text-center text-white p-5'>
            <div className='mb-5' style={{ maxWidth: "700px" }}>
              <h5 className=' mb-4'>VIVA Senior Doctor Dashboard</h5>

              <p>
                Centralized control to manage senior doctors, PG doctors, live
                teaching sessions, and academic resource requests.
              </p>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default Authentication;
