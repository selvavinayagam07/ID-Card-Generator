// Get all necessary elements
const idForm = document.getElementById('id-form');
const cardDisplayName = document.getElementById('card-display-name');
const cardDisplayCourse = document.getElementById('card-display-course');
const cardDisplayRollNumber = document.getElementById('card-display-roll-number');
const cardDobDisplay = document.getElementById('card-dob-display');
const cardBloodGroupDisplay = document.getElementById('card-blood-group-display');
const cardStudentPhoto = document.getElementById('card-student-photo');
const barcodePlaceholder = document.getElementById('barcode-placeholder');
const cardBarcodeRollNumber = document.getElementById('card-barcode-roll-number');
const idCardTemplate = document.getElementById('id-card-template');
const downloadPngBtn = document.getElementById('download-png-btn');
const downloadPdfBtn = document.getElementById('download-pdf-btn');
const cardAddressDisplay = document.getElementById('card-address-display');
const photoInput = document.getElementById('photo');

// --- Real-time updates based on form input ---
function updateCardPreview() {
    const name = document.getElementById('name').value.trim();
    const rollNumber = document.getElementById('roll-number').value.trim().toUpperCase();
    const course = document.getElementById('course').value.trim().toUpperCase();
    const dob = document.getElementById('dob').value.trim();
    const bloodGroup = document.getElementById('blood-group').value.trim().toUpperCase();
    const address = document.getElementById('address').value.trim();

    cardDisplayName.textContent = name || 'SELVAVINAYAGAM.A';
    cardDisplayRollNumber.textContent = rollNumber ? `Roll No: ${rollNumber}` : 'Roll No: 22CS3144';
    cardDisplayCourse.textContent = course || 'B.E - CSE';
    cardDobDisplay.textContent = dob || '27.04.2004';
    cardBloodGroupDisplay.textContent = bloodGroup || 'B+';

    // Format the address with line breaks
    const formattedAddress = address.split('\n').filter(line => line.trim() !== '').join('<br>');
    cardAddressDisplay.innerHTML = formattedAddress || 'KAMALAI PEERKALAIKADU,<br>KARAIKUDI TALUK,<br>SIVAGANGAI DISTRICT,<br>PHONE: 9976596922';

    // Update and generate the barcode
    cardBarcodeRollNumber.textContent = rollNumber || '22CS3144';
    generateBarcode(rollNumber || '22CS3144');
}

// Attach the update function to the form's input event
idForm.addEventListener('input', updateCardPreview);

// --- Photo Upload handling ---
photoInput.addEventListener('change', (e) => {
    const photoFile = e.target.files[0];
    if (photoFile) {
        const reader = new FileReader();
        reader.onload = (e) => {
            cardStudentPhoto.src = e.target.result;
        };
        reader.readAsDataURL(photoFile);
    }
});

// --- Function to generate barcode ---
function generateBarcode(rollNumber) {
    // Clear any previous barcode
    barcodePlaceholder.innerHTML = ''; 
    const svgElement = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svgElement.id = 'barcodeSvg';
    barcodePlaceholder.appendChild(svgElement);

    // Use JsBarcode to generate the barcode
    JsBarcode("#barcodeSvg", rollNumber, {
        format: "CODE128",
        lineColor: "#000",
        width: 1.5,
        height: 50,
        displayValue: false
    });
}

// Initial update on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCardPreview();
});

// --- Download Functionality ---
downloadPngBtn.addEventListener('click', async () => {
    try {
        const canvas = await html2canvas(idCardTemplate, {
            scale: 4, 
            useCORS: true,
            allowTaint: true
        });
        const image = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = image;
        link.download = 'id-card.png';
        link.click();
    } catch (err) {
        console.error("Error capturing the ID card as PNG: ", err);
        alert("Failed to download PNG. Please check for correct image paths.");
    }
});

downloadPdfBtn.addEventListener('click', async () => {
    const idCardWidthMM = 85.6;
    const idCardHeightMM = 53.98;
    const dpi = 300;
    const scale = dpi / 96;

    try {
        const canvas = await html2canvas(idCardTemplate, {
            scale: scale,
            useCORS: true,
            allowTaint: true
        });
        const imgData = canvas.toDataURL('image/jpeg', 1.0);

        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: [idCardWidthMM, idCardHeightMM],
        });
        
        pdf.addImage(imgData, 'JPEG', 0, 0, idCardWidthMM, idCardHeightMM);
        pdf.save('id-card.pdf');
    } catch (err) {
        console.error("Error capturing the ID card as PDF: ", err);
        alert("Failed to download PDF. Please check for correct image paths.");
    }
});