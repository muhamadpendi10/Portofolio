document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const now = new Date().toLocaleString("id-ID");
    document.getElementById("time").value = now;

    const formData = new FormData(form);
    formData.append("access_key", "5d4a3a8f-e87c-4bd0-a046-ca34be3933ff");

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        alert("Pesan berhasil dikirim!");
        form.reset();
      } else {
        alert("Gagal mengirim pesan. Coba lagi ya.");
        console.error("Web3Forms Error:", data);
      }
    } catch (err) {
      alert("Terjadi kesalahan jaringan.");
      console.error(err);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send";
      }
    }
  });
});