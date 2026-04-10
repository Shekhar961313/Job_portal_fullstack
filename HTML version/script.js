// Job array
let jobs = [
    { title: "Frontend Developer", company: "TechSoft", location: "Chandigarh" },
    { title: "Backend Developer", company: "CodeWorks", location: "Delhi" },
    { title: "Data Analyst", company: "DataMind", location: "Mumbai" }
];

// Show jobs on load
showJobs();

function showJobs() {

    let output = "";

    for (let i = 0; i < jobs.length; i++) {

        output += "<div style='border-bottom:1px solid #999;padding:15px 0'>";
        output += "<h3>" + jobs[i].title + "</h3>";
        output += "<p>Company: " + jobs[i].company + "</p>";
        output += "<p>Location: " + jobs[i].location + "</p>";

        // 👇 DELETE BUTTON ADDED HERE
        output += "<button onclick='deleteJob(" + i + ")'>Delete</button>";

        output += "</div>";
    }

    document.getElementById("result").innerHTML = output;
}

// Delete function
function deleteJob(index) {
    jobs.splice(index, 1);   // remove job from array
    showJobs();              // refresh list
}

// Add job
document.querySelector(".addCard").addEventListener("click", function () {

    let title = document.getElementById("newTitle").value;
    let company = document.getElementById("newCompany").value;
    let location = document.getElementById("newLocation").value;

    if (title === "" || company === "" || location === "") {
        alert("Fill all fields");
        return;
    }

    jobs.push({ title, company, location });

    showJobs();

    document.getElementById("newTitle").value = "";
    document.getElementById("newCompany").value = "";
    document.getElementById("newLocation").value = "";
});