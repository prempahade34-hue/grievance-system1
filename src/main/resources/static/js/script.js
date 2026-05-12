function startVoiceRecognition() {

    const recognition = new webkitSpeechRecognition();

    recognition.lang = "en-IN";

    recognition.onresult = function(event) {

        document.querySelector(".textarea-field").value =
            event.results[0][0].transcript;
    };

    recognition.start();
}

async function submitComplaint(){

    const complaintData = {

        name:
        document.getElementById("name").value,

        mobile:
        document.getElementById("mobile").value,

        department:
        document.getElementById("department").value,

        description:
        document.getElementById("description").value
    };

    const response =
    await fetch(
        "/api/complaints",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:
            JSON.stringify(
                complaintData
            )
        }
    );

    const data =
    await response.json();

    alert(
        "Complaint Submitted Successfully"
    );

    document.getElementById(
        "tokenText"
    ).innerHTML =

    `
    Complaint Registered Successfully
    <br>
    Token Number:
    ${data.token}
    `;

    document.getElementById(
        "name"
    ).value = "";

    document.getElementById(
        "mobile"
    ).value = "";

    document.getElementById(
        "description"
    ).value = "";

    document.getElementById(
        "department"
    ).value = "";
}

function detectDepartment(){

    const text =
    document.querySelector(".textarea-field")
    .value
    .toLowerCase();

    const dept =
    document.getElementById("department");

    if(text.includes("road")){
        dept.value = "Road Department";
    }

    else if(text.includes("water")){
        dept.value = "Water Department";
    }

    else if(text.includes("electricity")){
        dept.value = "Electricity Department";
    }

    else if(text.includes("garbage")){
        dept.value = "Sanitation Department";
    }
}

async function trackComplaint(){

    const token =
    document.getElementById(
        "trackingInput"
    ).value;

    const response =
    await fetch(
        `/api/complaints/${token}`
    );

    const complaint =
    await response.json();

    const result =
    document.getElementById(
        "trackingResult"
    );

    if(complaint){

        result.innerHTML =

        `
        <div class="tracking-card">

            <h2>Complaint Found</h2>

            <p>
            <strong>Token:</strong>
            ${complaint.token}
            </p>

            <p>

                <strong>Status:</strong>

                <span class="${
                    complaint.status === 'Resolved'
                    ? 'resolved-status'
                    : 'pending-status'
                }">

                    ${complaint.status}

                </span>

            </p>

            <p>
            <strong>Department:</strong>
            ${complaint.department}
            </p>

            <p>
            <strong>Description:</strong>
            ${complaint.description}
            </p>

        </div>
        `;
    }

    else{

        result.innerHTML =

        `
        <div class="tracking-card">

            <h2>
                Complaint Not Found
            </h2>

        </div>
        `;
    }
}

async function loadComplaints(){

    const response =
    await fetch(
        "/api/complaints"
    );

    const complaints =
    await response.json();

    let html = "";

    complaints.forEach(complaint => {

        html +=

        `
        <div class="tracking-card">

            <h2>
                ${complaint.token}
            </h2>

            <p>
                <strong>Name:</strong>
                ${complaint.name}
            </p>

            <p>
                <strong>Department:</strong>
                ${complaint.department}
            </p>

            <p>

                <strong>Status:</strong>

                <span class="${
                    complaint.status === 'Resolved'
                    ? 'resolved-status'
                    : 'pending-status'
                }">

                    ${complaint.status}

                </span>

            </p>

            <p>
                <strong>Description:</strong>
                ${complaint.description}
            </p>

            <button
                class="submit-btn"
                onclick="resolveComplaint('${complaint.token}')">

                Mark Resolved

            </button>

        </div>
        `;
    });

    document.getElementById(
        "allComplaints"
    ).innerHTML = html;
}

async function resolveComplaint(token){

    await fetch(

        `/api/complaints/${token}?status=Resolved`,

        {
            method:"PUT"
        }
    );

    loadComplaints();
}function adminLogin(){

    const username =
    document.getElementById(
        "adminUsername"
    ).value;

    const password =
    document.getElementById(
        "adminPassword"
    ).value;

    if(
        username === "admin"
        &&
        password === "admin123"
    ){

        window.location.href =
        "/admin";
    }

    else{

        alert(
            "Invalid Admin Credentials"
        );
    }
}async function searchComplaint(){

    const token =
    document.getElementById(
        "searchToken"
    ).value;

    const response =
    await fetch(
        `/api/complaints/${token}`
    );

    const complaint =
    await response.json();

    let html = "";

    if(complaint){

        html =

        `
        <div class="tracking-card">

            <h2>
                ${complaint.token}
            </h2>

            <p>
                <strong>Name:</strong>
                ${complaint.name}
            </p>

            <p>
                <strong>Status:</strong>
                ${complaint.status}
            </p>

            <p>
                <strong>Department:</strong>
                ${complaint.department}
            </p>

            <p>
                <strong>Description:</strong>
                ${complaint.description}
            </p>

        </div>
        `;
    }

    else{

        html =

        `
        <h2>
            Complaint Not Found
        </h2>
        `;
    }

    document.getElementById(
        "allComplaints"
    ).innerHTML = html;
}