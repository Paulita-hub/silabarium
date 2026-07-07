(function () {
  const form = document.querySelector(".contact__form");
  const feedback = document.getElementById("contact-feedback");
  if (!form || !feedback) return;

  const endpoint = "https://formsubmit.co/ajax/silabarium.ok@gmail.com";
  const submitButton = form.querySelector(".contact__submit");
  const defaultButtonText = submitButton ? submitButton.textContent : "ENVIAR";

  function setFeedback(message, type) {
    feedback.textContent = message;
    feedback.hidden = false;
    feedback.classList.remove("is-success", "is-error");
    if (type) feedback.classList.add(type);
  }

  function clearFeedback() {
    feedback.hidden = true;
    feedback.textContent = "";
    feedback.classList.remove("is-success", "is-error");
  }

  function setSubmitting(isSubmitting) {
    if (!submitButton) return;
    submitButton.disabled = isSubmitting;
    submitButton.textContent = isSubmitting ? "ENVIANDO..." : defaultButtonText;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearFeedback();
    setSubmitting(true);

    fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    })
      .then(function (response) {
        return response.json().then(function (data) {
          if (!response.ok) throw new Error(data.message || "Error al enviar");
          return data;
        });
      })
      .then(function () {
        form.reset();
        setFeedback("Mensaje enviado. ¡Gracias por contactarnos!", "is-success");
      })
      .catch(function () {
        setFeedback("No se pudo enviar. Intentá de nuevo.", "is-error");
      })
      .finally(function () {
        setSubmitting(false);
      });
  });
})();
