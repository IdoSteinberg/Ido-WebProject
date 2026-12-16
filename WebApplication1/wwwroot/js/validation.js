
window.onload = pageInitialize;

function pageInitialize() {
    mobilePrefInitialize();
    yearInitialize();
    monthInitialize();
    dayInitialize();
}

function mobilePrefInitialize() {
    var prefs = ["050", "051", "052", "053", "054", "055", "056", "057", "058"];
    var mobilePref = document.getElementById("pref");

    for (var i = 0; i < prefs.length; i++) {
        var option = document.createElement("option");
        option.value = prefs[i];
        option.text = prefs[i];
        mobilePref.appendChild(option);
    }
    mobilePref.selectedIndex = 2; // Set default selection to "052"
}

function dayInitialize() {
    var daySelect = document.getElementById("day");
    var monthSelect = document.getElementById("month");
    var yearSelect = document.getElementById("year");
    var month = parseInt(monthSelect.value);
    var year = parseInt(yearSelect.value);
    var daysInMonth = 31;

    if (month === 2) {
        daysInMonth = isLeapYear(year) ? 29 : 28;
    } else if (month === 4 || month === 6 || month === 9 || month === 11) {
        daysInMonth = 30;
    }

    daySelect.innerHTML = "";

    for (var i = 1; i <= daysInMonth; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        daySelect.appendChild(option);
    }
    daySelect.selectedIndex = 11; // Set default selection to "12"
}
function monthInitialize() {
    var monthSelect = document.getElementById("month");
    for (var i = 1; i <= 12; i++) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        monthSelect.appendChild(option);
    }
    monthSelect.selectedIndex = 0; // Set default selection to "1"
}
function yearInitialize() {
    var bYear = document.getElementById("year");
    const currentYear = new Date().getFullYear();
    const minAge = 15;

    if (!bYear) {
        return;
    }

    const minYear = currentYear - 122;
    const maxYear = currentYear - minAge;

    for (var i = maxYear; i >= minYear; i--) {
        var option = document.createElement("option");
        option.value = i;
        option.text = i;
        bYear.appendChild(option);
    }
    bYear.value = "2006"; // Set default selection to "2006"
}

function validateForm(event) {
    if (event) {
        event.preventDefault();
    }

    resetValidationState();

    var passwordOK = validatePassword();
    var confirmPasswordOK = validateConfirmPassword();
    var fNameOk = validateFirstName();
    var lNameOK = validateLastName();
    var emailOKResult = validateEmail();
    var phoneOK = validatePhone();
    var addressOK = validateAddress();
    var bdOK = validateBirthDate();

    var result = passwordOK && confirmPasswordOK && fNameOk && lNameOK && emailOKResult && phoneOK && addressOK && bdOK;
    if (!result) {
        return false;
    }

    if (event && event.target && typeof event.target.submit === "function") {
        event.target.submit();
    }

    return false;
}

function resetValidationState() {
    var fields = document.querySelectorAll("#form1 input, #form1 select");
    fields.forEach(function (field) {
        field.style.borderColor = "";
    });

    ["pass_error", "confirmPass_error", "fName_error", "lName_error", "email_error", "uMobile_error", "address_error", "age_error"].forEach(function (errorId) {
        var error = document.getElementById(errorId);
        if (error) {
            error.innerText = "";
        }
    });
}

function showError(controlName, errorMessage) {
    var control = document.getElementById(controlName);
    var errorId = controlName + "_error";

    if (controlName === "firstName") {
        errorId = "fName_error";
    } else if (controlName === "lastName") {
        errorId = "lName_error";
    } else if (controlName === "uPass") {
        errorId = "pass_error";
    } else if (controlName === "uEmail") {
        errorId = "email_error";
    }

    var errorControl = document.getElementById(errorId);

    if (control) {
        control.style.borderColor = "Red";
    }
    if (errorControl) {
        errorControl.innerHTML = errorMessage;
    }
}

function requiredFieldOK(fieldId, fieldName) {
    var field = document.getElementById(fieldId);
    if (!field || field.value.trim().length === 0) {
        showError(fieldId, fieldName + " is required.");
        return false;
    }
    return true;
}

function validateConfirmPassword() {
    var password = document.getElementById("uPass");
    var confirmPassword = document.getElementById("confirmPass");

    if (!confirmPassword || confirmPassword.value.trim().length === 0) {
        return requiredFieldOK("confirmPass", "Password confirmation");
    }

    if (!password || confirmPassword.value !== password.value) {
        document.getElementById("confirmPass_error").innerHTML = "Password confirmation must match the password.";
        confirmPassword.style.borderColor = "red";
        return false;
    }

    document.getElementById("confirmPass_error").innerHTML = "";
    confirmPassword.style.borderColor = "";
    return true;
}

function validatePassword() {
    var password = document.getElementById("uPass");
    var passwordPattern = /^[A-Za-z0-9]{6,}$/;

    if (!password || password.value.trim().length === 0) {
        return requiredFieldOK("uPass", "Password");
    }

    if (!passwordPattern.test(password.value)) {
        document.getElementById("pass_error").innerHTML = "Password must be at least 6 characters long and contain only English letters and numbers.";
        password.style.borderColor = "red";
        return false;
    }

    document.getElementById("pass_error").innerHTML = "";
    password.style.borderColor = "";
    return true;
}

function validateFirstName() {
    return validateName("firstName", "First name");
}

function validateLastName() {
    return validateName("lastName", "Last name");
}

function validateName(fieldId, fieldName) {
    var field = document.getElementById(fieldId);
    var namePattern = /^[A-Za-z\u0590-\u05FF]+(?:[\s'-][A-Za-z\u0590-\u05FF]+)*$/;

    if (!field || field.value.trim().length === 0) {
        return requiredFieldOK(fieldId, fieldName);
    }

    if (!namePattern.test(field.value.trim())) {
        document.getElementById(fieldId === "firstName" ? "fName_error" : "lName_error").innerHTML = fieldName + " may contain letters, spaces, apostrophes, and hyphens only.";
        field.style.borderColor = "red";
        return false;
    }

    document.getElementById(fieldId === "firstName" ? "fName_error" : "lName_error").innerHTML = "";
    field.style.borderColor = "";
    return true;
}

function validateEmail() {
    var email = document.getElementById("uEmail");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || email.value.trim().length === 0) {
        return requiredFieldOK("uEmail", "Email");
    }

    if (!emailPattern.test(email.value.trim())) {
        document.getElementById("email_error").innerHTML = "Please enter a valid email address.";
        email.style.borderColor = "red";
        return false;
    }

    document.getElementById("email_error").innerHTML = "";
    email.style.borderColor = "";
    return true;
}

function validatePhone() {
    var phone = document.getElementById("uMobile");
    var phonePattern = /^\+?[\d\s()-]{7,20}$/;

    if (!phone || phone.value.trim().length === 0) {
        return requiredFieldOK("uMobile", "Phone");
    }

    var phoneDigits = phone.value.replace(/\D/g, "");
    if (!phonePattern.test(phone.value.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        document.getElementById("uMobile_error").innerHTML = "Please enter a valid phone number.";
        phone.style.borderColor = "red";
        return false;
    }

    document.getElementById("uMobile_error").innerHTML = "";
    phone.style.borderColor = "";
    return true;
}

function validateAddress() {
    var address = document.getElementById("address");
    var result = requiredFieldOK("address", "Address");

    if (result) {
        document.getElementById("address_error").innerHTML = "";
        address.style.borderColor = "";
    }

    return result;
}

function ValidateAge() {
    var age = document.getElementById("client_age");
    age.style.borderColor = "";
    var error = document.getElementById("age_error").innerText = "";
    var tmpAge = parseInt(age.value);
    if ((age.value.length == 0) || (tmpAge < 13)) {
        age.style.borderColor = "red";
        age.focus();
        var error = document.getElementById("age_error");
        if (age.value.length == 0) {
            error.innerText = "לא הוכנס גיל";
        } else {
            error.innerText = "גיל מינימום כניסה לאתר הוא 13";
        }
        return false;
    }
    return true;
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
 
function validateBirthDate() {

    var bDate_day = document.getElementById("day");
    var bDate_month = document.getElementById("month");
    var bDate_year = document.getElementById("year");

    switch (bDate_month.value) {
        case '4':
        case '6':
        case '9':
        case '11':
            if (parseInt(bDate_day.value) == 31) {
                updateControl("bDay", "*בחודש זה יש 30 ימים");
                return false;
            }
            break;

        case '2': //שנה מעוברת msg = "בחודש זה יש 29 ימים";
            if (isLeapYear(parseInt(bDate_year.value))) {
                if (parseInt(bDate_day.value) > 29) {
                    updateControl("bDay", "*בחודש זה יש 29 ימים");
                    return false;
                }
            } else if (parseInt(bDate_day.value) > 28) {
                updateControl("bDay", "*בחודש זה יש 28 ימים");
                return false;
            }
            break;
    }
    return true;
}
