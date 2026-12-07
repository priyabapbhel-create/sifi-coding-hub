const descriptions = {
  "Code Studio": "Your C and C++ programming workspace.",
  "AI Intelligence": "Generate, explain and improve code.",
  "Smart Compiler": "Compile projects and diagnose errors.",
  "Board Manager": "Manage embedded development boards.",
  "Library Center": "Search and organize programming libraries.",
  "Device Lab": "Connect devices and use serial tools.",
  "MakerSpace": "Manage your development projects.",
  "App Builder": "Create dashboards for IoT projects."
};

document.querySelectorAll(".tools button").forEach(button => {
  button.addEventListener("click", () => {
    const page = button.dataset.page;

    document.getElementById("pageTitle").textContent = page;

    document.getElementById("pageDescription").textContent =
      descriptions[page];

    document.querySelector(".workspace").scrollIntoView({
      behavior: "smooth"
    });
  });
});y6
