const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

function renderServices(filter = "all") {
  const table = document.getElementById("serviceTable");
  table.innerHTML = "";

  const filtered = filter === "all"
    ? services
    : services.filter(s => s.status === filter);

  filtered.forEach(service => {
    table.innerHTML += `
      <tr>
        <td>${service.name}</td>
        <td class="${service.status.toLowerCase()}">${service.status}</td>
        <td>${service.update}</td>
      </tr>
    `;
  });
}

document.getElementById("statusFilter")
.addEventListener("change", function() {
  renderServices(this.value);
});

document.getElementById("incident-form")
.addEventListener("submit", function(e) {
  e.preventDefault();

  const service = document.getElementById("service").value;
  const summary = document.getElementById("summary").value.trim();
  const message = document.getElementById("message");

  if (!service) {
    message.style.color = "red";
    message.textContent = "Please select a service.";
    return;
  }

  if (summary.length < 10 || summary.length > 120) {
    message.style.color = "red";
    message.textContent =
      "Summary must be between 10 and 120 characters.";
    return;
  }

  message.style.color = "green";
  message.textContent =
    `Demo report accepted for ${service}`;

  document.getElementById("summary").value = "";
});

renderServices();