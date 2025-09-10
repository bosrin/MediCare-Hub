document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault(); // default submit বন্ধ
  alert("✅ Your message has been sent successfully!");
  this.reset(); // ফর্ম reset করবে
});
