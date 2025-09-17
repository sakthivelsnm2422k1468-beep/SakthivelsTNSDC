// Simple interaction for portfolio
document.addEventListener("DOMContentLoaded", () => {
  console.log("Portfolio Loaded Successfully!");
  
  // Example: Highlight contact email on click
  const email = document.querySelector("#contact a");
  email.addEventListener("click", () => {
    alert("Thanks for reaching out to me!");
  });
});