document.getElementById("formLogin").addEventListener("submit", function(event) {
      event.preventDefault();

      const emailUser = document.getElementById("email").value.trim().toLowerCase();
      const emailAdmin = "admin@gmail.com";

      if (emailUser === emailAdmin) {
        window.location.href = "orders.html";
      } else {
        window.location.href = "index.html";
      }
    });