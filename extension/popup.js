// Show selected text on load
window.addEventListener("DOMContentLoaded", () => {
  // Fetch selected text more robustly using chrome.scripting
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length > 0 && tabs[0].url.includes("linkedin.com")) {
      chrome.scripting.executeScript(
        {
          target: { tabId: tabs[0].id },
          function: () => window.getSelection().toString(),
        },
        (injectionResults) => {
          if (injectionResults && injectionResults[0] && injectionResults[0].result) {
            document.getElementById("postText").value = injectionResults[0].result.trim();
          }
        }
      );
    }
  });

  // Fetch time spent
  chrome.storage.local.get(["timeSpent"], data => {
    const seconds = data.timeSpent || 0;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById("timeSpent").innerText = `${mins}m ${secs}s`;
  });
});

document.getElementById("generateBtn").addEventListener("click", async () => {
  const generateBtn = document.getElementById("generateBtn");
  const resultDiv = document.getElementById("result");
  const copyBtn = document.getElementById("copyBtn");

  // Show loading state
  generateBtn.disabled = true;
  generateBtn.classList.add("loading");
  resultDiv.innerText = ""; // Clear previous result
  copyBtn.style.display = "none"; // Hide copy button

  const text = document.getElementById("postText").value;
  const tone = document.getElementById("tone").value;

  try {
    const res = await fetch("http://localhost:5000/generate_comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, tone })
    });

    const data = await res.json();
    if (data.comment) {
      resultDiv.innerText = data.comment;
      copyBtn.style.display = "block";
    } else {
      resultDiv.innerText = "Error generating comment.";
    }
  } catch (error) {
    console.error("Error calling backend:", error);
    resultDiv.innerText = "Error connecting to backend.";
  } finally {
    // Hide loading state
    generateBtn.disabled = false;
    generateBtn.classList.remove("loading");
  }
});

document.getElementById("copyBtn").addEventListener("click", () => {
  const comment = document.getElementById("result").innerText;
  navigator.clipboard.writeText(comment);
  alert("Copied to clipboard!");
});