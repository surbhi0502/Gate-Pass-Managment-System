document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("visitorForm");
  const qrContainer = document.getElementById("qrContainer");
  const qrCodeDiv = document.getElementById("qrcode");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Collect form values
    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const purpose = document.getElementById("purpose").value;
    const department = document.getElementById("department").value;
    const email = document.getElementById("email").value;

    // Create a string with the visitor's info
    const visitorInfo = `
      Name: ${name}
      Address: ${address}
      Purpose: ${purpose}
      Department: ${department}
      Email: ${email}
    `;

    // Clear previous QR code if any
    qrCodeDiv.innerHTML = "";

    // Create the QR code
    const qr = new QRious({
      element: document.createElement("canvas"),
      value: visitorInfo,
      size: 200,
      level: 'H'
    });

    qrCodeDiv.appendChild(qr.element);

    // Show the QR container
    qrContainer.style.display = "block";

    // Optionally, reset the form
    form.reset();
  });
});

