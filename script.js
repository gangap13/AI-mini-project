// ===== Fake Profile Detection Logic =====

document.getElementById("detectBtn").addEventListener("click", detectFakeProfile);

function detectFakeProfile() {
  const username = document.getElementById("username").value.trim();
  const followers = parseInt(document.getElementById("followers").value);
  const posts = parseInt(document.getElementById("posts").value);
  const age = parseInt(document.getElementById("age").value);
  const hasProfilePic = document.getElementById("profilePic").value;

  let score = 0;

  // Simple heuristic-based scoring
  if (followers < 20) score += 2;
  if (posts < 5) score += 2;
  if (age < 30) score += 2;
  if (hasProfilePic === "no") score += 2;
  if (/\\d{4,}/.test(username)) score += 1; // suspicious if many digits

  let verdict = "";
  let color = "";

  if (score >= 7) {
    verdict = "🚨 Likely Fake Profile";
    color = "#ff7b7b";
  } else if (score >= 4) {
    verdict = "⚠️ Suspicious Profile";
    color = "#ffcc66";
  } else {
    verdict = "✅ Likely Genuine Profile";
    color = "#74d680";
  }

  const verdictEl = document.getElementById("verdict");
  verdictEl.textContent = verdict;
  verdictEl.style.color = color;
}
