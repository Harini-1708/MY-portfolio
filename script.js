// Initialize EmailJS with your public key
(function () {
  emailjs.init("gEFRP69k_l3naBtxC"); // Example: EaXyz123abc
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm("service_harini01", "template_mf2f603", this)
    .then(function () {
      alert("✅ Message sent successfully!");
      document.getElementById("contact-form").reset();
    }, function (error) {
      alert("❌ Failed to send message.\n" + JSON.stringify(error));
    });
});
