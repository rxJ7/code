(function () {
    'use strict';

    const form = document.querySelector('.needs-validation');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const codeInput = document.getElementById('code');
        const message = document.getElementById('message');
        const code = codeInput.value.trim();

        message.classList.remove("text-danger", "text-success");

        if (code === "") {
            message.classList.add("text-danger");
            message.textContent = "Please enter a code.";
            codeInput.focus();
            return;
        }

        if (code === "3007") {
            message.classList.add("text-success");
            message.textContent = "Correct code! Redirecting...";

            setTimeout(() => {
                location.replace("success.html"); // Change to your page
            }, 1000);

        } else {
            message.classList.add("text-danger");
            message.textContent = "Wrong code!";
            codeInput.value = "";
            codeInput.focus();
        }
    });

})();