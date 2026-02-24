document.addEventListener("DOMContentLoaded", function () {

  const footer = document.getElementById("golux-footer");

  footer.innerHTML = `
    <footer class="golux-footer">

      <div class="container">
        <div class="row gy-4">

          <div class="col-lg-3 col-md-6">
            <h5 class="footer-title">GoLux Hotel</h5>
            <p class="footer-text">
              Experience comfort and luxury in the heart of Mauritius.
              Your perfect stay starts with us.
            </p>
          </div>

          <div class="col-lg-3 col-md-6">
            <h5 class="footer-title">Quick Links</h5>
            <ul class="footer-links">
              <li><a href="Home.html">Home</a></li>
              <li><a href="Hotel.html">Hotel</a></li>
              <li><a href="booking.html">Booking</a></li>
              <li><a href="transport.html">Transport</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6">
            <h5 class="footer-title">Contact Us</h5>
            <p class="footer-text">
              📍 Grand Baie, Mauritius <br>
              📞 +230 123 4567 <br>
              ✉ info@golux.com
            </p>
          </div>

          <div class="col-lg-3 col-md-6">
            <h5 class="footer-title">Follow Us</h5>
            <div class="footer-social">
              <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#"><i class="fa-brands fa-instagram"></i></a>
              <a href="#"><i class="fa-brands fa-twitter"></i></a>
              <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
            </div>
          </div>

        </div>
      </div>

      <div class="footer-bottom">
        © 2026 GoLux Hotel. All Rights Reserved.
      </div>

    </footer>
  `;
});
