function openLibrary() {
window.location.href="library.html";
}
function openCanteen() {
    document.getElementById("message").innerHTML ="Welcome to Digital Canteen!";
}
function goHome()
{
    window.location.href="m1index.html";
}
function generateQR() {
    // get the student ID entered by the user
    const input =
    document.getElementById("studentId");
    if (!input) {
        alert("Student ID input box not found!");
        return;
    }
    const studentId = input.value.trim();
    // find the empty QR code container
    const qrContainer =
    document.getElementById("qrcode");
    //find the message paragraph
    const qrMessage =
    document.getElementById("qrMessage");
    // check whether the student ID is empty
    if (studentId === "") {
        qrMessage.textContent = "Please enter a student ID.";
        return;
    }
    //remove ay previously generated QR code
    qrContainer.innerHTML = "";
    // prepare the information for the QR code
    const qrData = "DCA-STUDENT:" + studentId;
    // generate the QR code
    new QRCode(qrContainer, {
        text: qrData,
        width: 180,
        height: 180
    });
    // Display a success message
    qrMessage.textContent = "QR code generated for " + studentId;
}
let html5QrCode;
document.getElementById("startScanner").addEventListener("click",function () {
    const result =
    document.getElementById("scan-result");
    html5QrCode = new Html5Qrcode("reader");
result.textContent = "Starting camera...";
html5QrCode.start(
    { facingMode: "environment" },
    {
        fps: 10,
        qrbox: { width: 250, height: 250 }
    },
    function (decodedText) {
        let studentID = decodedText;
        //Remove the prefix used when generating QR codes
        if(decodedText.startsWith("BCA-STUDENT:")) {
            studentID =
            decodedText.replace("BCA-STUDENT:", "");
        }
        result.textContent =
        "Student ID: " + studentID;
        //Stop scanning after successful reading
        html5QrCode.stop();
    },
    function (errorMessage) {
        //Ignore unsuccessful scan attempts
    }
).catch(function (error) {
    result.textContent =
    "Camera error: " + error;});
}) 
// Start the student QR code scanner
function startScanner() {
    const result =
document.getElementById("scan-result");
    const scanner = new Html5QrcodeScanner("reader",
        {
            fps: 10,
            qrbox: {
                width: 250,
                height: 250
            }
        },
        false
    );
    scanner .render(function(decodedText) {
        //Remove the prefix from the QR data
        const studentId =
decodedText.replace(
            "DCA-STUDENT:",
            ""
        );
        // Display scanned student ID
        result.textContent =
        "Successfully scanned! Student ID: " + studentId;
    });
}
//Start scanner when page loads
 window.addEvenListener("load",startScanner);