// Inisialisasi EmailJS
emailjs.init("trcz4DGRDB5jJFfL7"); // public key 

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    //  waktu kirim
    const now = new Date().toLocaleString();
    document.getElementById("time").value = now;

    emailjs.sendForm("service_wssh4pn", "template_q6gow9g", this)
      .then(() => {
        alert("Pesan berhasil dikirim!");
        form.reset();
      })
      .catch((error) => {
        alert("Terjadi kesalahan saat mengirim pesan.");
        console.error("EmailJS Error:", error);
      });
  });
});
