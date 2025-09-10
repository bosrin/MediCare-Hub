const faqs = document.querySelectorAll(".faq-item");

faqs.forEach(item => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    item.classList.toggle("active");

    // Close others
    faqs.forEach(faq => {
      if (faq !== item) faq.classList.remove("active");
    });
  });
});
