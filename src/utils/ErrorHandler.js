import Swal from "sweetalert2";
import Cookies from "js-cookie";
export const onLoading = () => Swal.showLoading();

export const onLoadingClose = () => Swal.close();
export const onSuccess = ({ message = "" }) => {
  return Swal.fire({
    icon: "success",
    title: message || "Your work has been saved",
    showConfirmButton: false,
    timer: 1500,
    confirmButtonText: "Done",
    customClass: {
      confirmButton: "login-btn my-confirm-btn",
    },

    buttonsStyling: false,
  });
};

export const onErrorHandler = (error, navigate) => {
  const status = error?.response?.status;
  const authErrors = [401, 408, 440];

  if (authErrors.includes(status)) {
    Swal.fire({
      icon: "error",
      title: "Login Failed",
      text: error?.response?.data?.message || "Please login again",
    });

    localStorage.removeItem("doctorDetails");

    if (process.env.REACT_APP_BLISS_TOKEN_KEY) {
      Cookies.remove(process.env.REACT_APP_BLISS_TOKEN_KEY);
    }

    setTimeout(() => {
      navigate("/login");
    }, 1500);

    return;
  }

  // 🔥 Other errors (400, 404, 500, etc.)
  Swal.fire({
    icon: "error",
    title:
      status === 500
        ? "Server Error"
        : status === 404
          ? "Not Found"
          : status === 400
            ? "Bad Request"
            : "Error",

    text:
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.",
  });
};

export const onDelete = async (name) => {
  const result = await Swal.fire({
    title: "Delete Video?",
    text: `Are you sure you want to delete Dr. ${name}'s video?`,
    showCancelButton: true,
    confirmButtonText: "Delete",
    cancelButtonText: "Cancel",
    buttonsStyling: false,
    customClass: {
      confirmButton: "btn-delete",
      cancelButton: "btn-cancel",
    },
  });

  return result.isConfirmed;
};
