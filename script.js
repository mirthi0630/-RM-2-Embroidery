const designFile = document.getElementById("designFile");
const preview = document.getElementById("preview");

// Show uploaded design preview
designFile.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) {
    preview.style.display = "none";
    return;
  }

  if (!file.type.startsWith("image/")) {
    alert("Please upload an image file.");
    this.value = "";
    preview.style.display = "none";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Please upload an image smaller than 5 MB.");
    this.value = "";
    preview.style.display = "none";
    return;
  }

  const reader = new FileReader();

  reader.onload = function (event) {
    preview.src = event.target.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);
});

// Send customisation details to WhatsApp
document.getElementById("customForm")
  .addEventListener("submit", function (event) {

  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const colour = document.getElementById("shirtColour").value;
  const type = document.getElementById("embroideryType").value;
  const size = document.getElementById("shirtSize").value;
  const quantity = document.getElementById("quantity").value;
  const design = document.getElementById("designChoice").value;
  const description = document.getElementById("description").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  const message = `
*NEW CUSTOM ORDER ENQUIRY*
*(RM)² EMBROIDERY*

*Customer Details*
Name: ${name}
Mobile: ${phone}

*Shirt Customisation*
Shirt Colour: ${colour}
Embroidery Type: ${type}
Shirt Size: ${size}
Quantity: ${quantity}

*Design Selection*
Design: ${design}

*Additional Requirements*
${description || "Not specified"}

*Pricing*
Please check the design and confirm the quotation.

*Reference Image*
${designFile.files.length > 0
  ? "Customer has selected an image. They will attach it in WhatsApp."
  : "No reference image uploaded."}

Thank you!
  `;

  const whatsappNumber = "918870641227";

  const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});