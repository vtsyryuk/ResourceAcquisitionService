const form = document.querySelector("#commands");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const status = document.querySelector("#status");
  const lockState = document.querySelector("#lock-state");
  const details = document.querySelector("#result");
  lockState.hidden = true;
  details.textContent = "";
  const query = new URLSearchParams({ action: event.submitter.value,
    user: document.querySelector("#user").value, key: document.querySelector("#resource").value });
  try {
    const response = await fetch(`/api/command?${query}`, { method: "POST" });
    if (!response.ok) throw new Error(await response.text());
    const result = await response.json();
    status.textContent = result.result;
    if (result.state === "Locked") {
      lockState.textContent = `Locked by ${result.owner}. Only that owner can release the active lock.`;
    } else if (result.result === "UnlockFailed") {
      lockState.textContent = "No active lock to release. The lock may have expired.";
    } else {
      lockState.textContent = "Unlocked. This resource has no owner.";
    }
    lockState.hidden = false;
    details.textContent = JSON.stringify(result, null, 2);
  } catch (error) {
    status.textContent = `Request failed: ${error.message}`;
  }
});
