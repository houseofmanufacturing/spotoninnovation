document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("status").textContent = "Bedankt! Je bericht is verstuurd.";
});
