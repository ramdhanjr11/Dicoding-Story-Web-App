import Swal from "sweetalert2";

export async function showLogoutAlert() {
  return await Swal.fire({
    title: "Are you sure you want to logout?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, logout",
  });
}

export async function showInfoAlert(title) {
  Swal.fire({
    title: title,
    icon: "info",
  });
}

export async function showSuccessAlert(title) {
  Swal.fire({
    title: title,
    icon: "success",
  });
}

export async function showErrorAlert(title) {
  Swal.fire({
    title: title,
    icon: "error",
  });
}

export async function showImageAlert({ title, text, imageUrl, confirmText }) {
  return await Swal.fire({
    title: title,
    text: text,
    imageUrl: imageUrl,
    imageWidth: 500,
    imageHeight: 300,
    imageAlt: "Custom image",
    showConfirmButton: true,
    confirmButtonText: confirmText,
    showCancelButton: true,
  });
}
