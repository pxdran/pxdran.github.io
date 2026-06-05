    const clearbtn = document.querySelector("#clearButton");
    const submitBtn = document.querySelector("#submitButton");

    function clearForm() {
      document.querySelectorAll("input, textarea").forEach((input) => {
        input.value = "";
      });
    }

    function submitForm() {
      if (submitButton) {
        alert("Form submitted!");
        clearForm();
      }
    }