// Show the current date in the footer of both pages.
let lastUpdated = document.getElementById("lastUpdated");

if (lastUpdated) {
    lastUpdated.textContent = new Date();
}
// Check the review and show a thank-you message.
function submitReview() {
    let name = document.getElementById("reviewerName").value;
    let anonymous = document.getElementById("anonymous").checked;
    let car = document.getElementById("carName").value;
    let title = document.getElementById("reviewTitle").value;
    let content = document.getElementById("reviewContent").value;

    // Check that the required review information has been entered.
    if (car == "" || title == "" || content == "") {
        alert("Please enter the car or brand, review title and review content.");
    }
    else if (anonymous == false && name == "") {
        alert("Please enter your name or choose Post Anonymously.");
    }
    else {
        document.getElementById("reviewMessage").textContent = "Thank you. Your review has been received. Reviews are not saved.";
    }
}

// Check required fields and password matches the confirmation box on the sign-up Form
function createAccount() {
	let name = document.getElementById("accountName").value;
	let displayName = document.getElementById("displayName").value;
	let email = document.getElementById("email").value;
	let newsletter = document.getElementById("newsletter").checked;
	let pass = document.getElementById("password").value;
	let confirmPassword = document.getElementById("passwordConfirm").value;
	
	// checking fields
	if (name == "" || pass == "" || email == "") {
        alert("Please fill out your name, email, and password.");
    }
    else if (pass != confirmPassword) {
        alert("Passwords do not match");
    }
	else if (newsletter == true) {
		document.getElementById("signupMessage").textContent = "Thank you. Your account have been created and you will begin receiving the monthly newsletter.";
    }
	else {
        document.getElementById("signupMessage").textContent = "Thank you. Your account have been created.";
	}
}

// Search for cars by name or brand.
function searchCars() {
    let searchText = document.getElementById("searchCar").value.toLowerCase();

    let carCards = document.getElementsByClassName("car-card");

    for (let i = 0; i < carCards.length; i++) {
        let carName = carCards[i].textContent.toLowerCase();

        if (carName.includes(searchText)) {
            carCards[i].style.display = "block";
        }
        else {
            carCards[i].style.display = "none";
        }
    }
}
