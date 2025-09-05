let base64Image = "";

document.getElementById("fileInput").addEventListener("change", function () {
  const file = this.files[0];
  const reader = new FileReader();
  reader.onload = function (e) {
    base64Image = e.target.result;
    document.getElementById("originalImage").src = base64Image;
  };
  reader.readAsDataURL(file);
});

function encryptImage() {
  const key = document.getElementById("keyInput").value;
  if (!base64Image || !key) {
    alert("Please select an image and enter a key!");
    return;
  }
  const encrypted = CryptoJS.AES.encrypt(base64Image, key).toString();
  document.getElementById("encryptedOutput").value = encrypted;
  alert("Image encrypted successfully!");
}

function decryptImage() {
  const key = document.getElementById("keyInput").value;
  const encryptedData = document.getElementById("encryptedOutput").value;
  if (!encryptedData || !key) {
    alert("Please enter a key and encrypted data!");
    return;
  }
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedData, key);
    const decryptedBase64 = bytes.toString(CryptoJS.enc.Utf8);
    if (!decryptedBase64) throw new Error("Invalid key or corrupted data");
    document.getElementById("decryptedImage").src = decryptedBase64;
    alert("Image decrypted successfully!");
  } catch (error) {
    alert("Decryption failed: " + error.message);
  }
}
