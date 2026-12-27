async function loadCustomMember(memberId) {
  const url = `https://YOUR_USERNAME.github.io/my-id-api/data/members.json?v=${Date.now()}`;
  // Alternative without GitHub Pages (public repos only, no custom headers):
  // const url = "https://raw.githubusercontent.com/YOUR_USERNAME/my-id-api/main/data/members.json";

  const res = await fetch(url);
  if (!res.ok) throw new Error("Could not load member database.");
  const members = await res.json();

  const member = members.find((m) => m.id === memberId.trim());
  if (!member) {
    statusEl.textContent = "ID not found.";
    return;
  }

  statusEl.textContent = "";
  document.getElementById("photo").src = member.photo;
  document.getElementById("fullName").textContent = member.name;
  document.getElementById("handle").textContent = member.role;
  document.getElementById("idNum").textContent = member.id;
  document.getElementById("company").textContent = member.department;
  document.getElementById("location").textContent = member.location;
}