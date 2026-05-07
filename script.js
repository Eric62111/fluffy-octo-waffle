// Switch Start to Other
function showPlan() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('plan-screen').style.display = 'block';
}

function showStart() {
    document.getElementById('start-screen').style.display = 'block';
    document.getElementById('plan-screen').style.display = 'none';
}

// Redirect and history delete
function quickExit() {
    window.location.replace("https://www.tiktok.com");
}

// Add Checklist Items
function newItem() {
    let val = document.getElementById('add-item').value;
    if(val) {
        let area = document.getElementById('list-area');
        area.innerHTML += `<label><input type="checkbox"> ${val}</label><br>`;
        document.getElementById('add-item').value = "";
    }
}

// Add Contact to List
function newContact() {
    let name = document.getElementById('c-name').value;
    let phone = document.getElementById('c-phone').value;
    if(name && phone) {
        let list = document.getElementById('contact-display');
        list.innerHTML += `<li><strong>${name}:</strong> ${phone}</li>`;
        document.getElementById('c-name').value = "";
        document.getElementById('c-phone').value = "";
    }
}

// Uses Browser Print to save as PDF
function savePDF() {
    alert("Pick 'Save as PDF' in the Settings ");
    window.print();
    
    // Refresh page after printing to clear data
    setTimeout(function() {
        if (confirm("After download finished, Click ok to clear your data.")) {
            location.reload(); 
        }
    }, 1000);
}