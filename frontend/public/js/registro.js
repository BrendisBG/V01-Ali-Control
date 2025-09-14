document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formRegistro");
  const alertContainer = document.getElementById("alertContainer");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    if (password.value !== confirmPassword.value) {
      confirmPassword.classList.add("is-invalid");
      valid = false;
    } else {
      confirmPassword.classList.remove("is-invalid");
    }

   
    if (!form.checkValidity()) {
      valid = false;
      form.classList.add("was-validated");
    }

    if (valid) {
      
      alertContainer.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show" role="alert">
          🎉 Registro exitoso. Se ha enviado un correo de activación a <strong>${document.getElementById("correo").value}</strong>.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>`;
      
      form.reset();
      form.classList.remove("was-validated");
    }
  });
});
