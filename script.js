let selectedFile = null;

function selectImage() {
  document.getElementById("imageInput").click();
}

document.getElementById("imageInput").addEventListener("change", function (e) {
  selectedFile = e.target.files[0];
  if (selectedFile) {
    document.getElementById("progress").innerText =
      "✔ Đã chọn ảnh: " + selectedFile.name;
  }
});

// OCR FUNCTION
function startOCR() {
  if (!selectedFile) {
    alert("Vui lòng tải ảnh lên trước!");
    return;
  }

  const progressEl = document.getElementById("progress");
  const output = document.getElementById("outputText");

  output.value = "";
  progressEl.innerText = "⏳ Đang nhận dạng văn bản...";

  Tesseract.recognize(selectedFile, "vie+eng", {
    logger: (m) => {
      if (m.status === "recognizing text") {
        progressEl.innerText =
          "🔍 Đang xử lý: " + Math.round(m.progress * 100) + "%";
      }
    },
  })
    .then(({ data: { text } }) => {
      output.value = text;
      progressEl.innerText = "✅ Hoàn thành OCR!";
    })
    .catch((err) => {
      console.error(err);
      progressEl.innerText = "❌ Lỗi OCR!";
    });
}