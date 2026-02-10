const API_URL = "http://localhost:5000";

function sendRequest() {
  const type = document.getElementById("type").value;
  const input = document.getElementById("input").value;
  const output = document.getElementById("output");

  let payload;

  try {
    if (type === "fibonacci") {
      payload = { fibonacci: Number(input) };
    } 
    else if (type === "AI") {
      payload = { AI: input };
    } 
    else {
      payload = { [type]: JSON.parse(input) };
    }
  } catch {
    output.textContent = "❌ Invalid input format";
    return;
  }

  fetch(`${API_URL}/bfhl`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  })
    .then(res => res.json())
    .then(data => {
      output.textContent = JSON.stringify(data, null, 2);
    })
    .catch(err => {
      output.textContent = "❌ Error connecting to API";
    });
}

function checkHealth() {
  const output = document.getElementById("output");

  fetch(`${API_URL}/health`)
    .then(res => res.json())
    .then(data => {
      output.textContent = JSON.stringify(data, null, 2);
    })
    .catch(() => {
      output.textContent = "❌ Health check failed";
    });
}
