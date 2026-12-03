
import './App.css'

function App() {
  const goToBooking = (carName = '') => {
    const bookingSection = document.getElementById('booking')
    bookingSection.scrollIntoView({ behavior: 'smooth' })

    if (carName) {
      document.getElementById('car-select').value = carName
    }
  }

  const handleBooking = (e) => {
    e.preventDefault()

    const form = e.target
    const pickupDate = new Date(form.pickup.value + 'T00:00:00')
    const returnDate = new Date(form.return.value + 'T00:00:00')

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (pickupDate < today) {
      alert('Pickup date cannot be in the past!')
      return
    }

    if (returnDate <= pickupDate) {
      alert('Return date must be after pickup date!')
      return
    }

    alert('Booking request submitted successfully!')
    form.reset()
  }

  const handleContact = (e) => {
    e.preventDefault()
    alert('Thank you! Your message has been submitted.')
    e.target.reset()
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">LUXEDRIVE</div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#cars">Our Cars</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Drive Your <span>Dream</span></h1>

          <p>
            Experience luxury, comfort and performance.
            Discover our premium collection of cars
            and make every journey unforgettable.
          </p>

          <button onClick={() => goToBooking()}>
            Book Your Ride
          </button>
        </div>
      </section>

      {/* Cars */}
      <section className="cars-section" id="cars">
        <h2>Explore Our <span>Collection</span></h2>

        <p className="section-subtitle">
          Discover luxury cars for every journey.
        </p>

        <div className="car-grid">

          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800"
              alt="Porsche"
            />
            <h3>Porsche 911</h3>
            <p>Luxury Sports Car</p>
            <h4>₹15,000 / day</h4>
            <button onClick={() => goToBooking('Porsche 911')}>
              Book Now
            </button>
          </div>

          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800"
              alt="BMW"
            />
            <h3>BMW 5 Series</h3>
            <p>Premium Sedan</p>
            <h4>₹10,000 / day</h4>
            <button onClick={() => goToBooking('BMW 5 Series')}>
              Book Now
            </button>
          </div>

          <div className="car-card">
            <img
              src="https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800"
              alt="Range Rover"
            />
            <h3>Range Rover</h3>
            <p>Luxury SUV</p>
            <h4>₹18,000 / day</h4>
            <button onClick={() => goToBooking('Range Rover')}>
              Book Now
            </button>
          </div>

        </div>
      </section>

      {/* Booking */}
      <section className="booking-section" id="booking">
        <h2>Book Your <span>Dream Car</span></h2>

        <p>Fill in your details to request a reservation.</p>

        <form className="booking-form" onSubmit={handleBooking}>
          <input
            type="text"
            name="customerName"
            placeholder="Full Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            required
          />

          <select id="car-select" name="car" defaultValue="" required>
            <option value="" disabled>Select Your Car</option>
            <option value="Porsche 911">Porsche 911</option>
            <option value="BMW 5 Series">BMW 5 Series</option>
            <option value="Range Rover">Range Rover</option>
          </select>

          <label htmlFor="pickup-date">Pickup Date</label>
          <input
            id="pickup-date"
            type="date"
            name="pickup"
            required
          />

          <label htmlFor="return-date">Return Date</label>
          <input
            id="return-date"
            type="date"
            name="return"
            required
          />

          <button type="submit">
            Submit Booking Request
          </button>
        </form>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <div className="about-content">
          <h2>About <span>LuxeDrive</span></h2>

          <p>
            At LuxeDrive, we believe every journey should
            feel extraordinary. We offer a premium collection
            of luxury vehicles designed for comfort,
            performance and unforgettable experiences.
          </p>

          <div className="about-stats">
            <div>
              <h3>50+</h3>
              <p>Luxury Cars</p>
            </div>

            <div>
              <h3>1000+</h3>
              <p>Happy Customers</p>
            </div>

            <div>
              <h3>24/7</h3>
              <p>Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <h2>Get In <span>Touch</span></h2>

        <p>Have questions? We'd love to hear from you.</p>

        <form className="contact-form" onSubmit={handleContact}>
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>LUXEDRIVE</h3>
        <p>Experience Luxury. Drive Beyond.</p>
        <p>© 2026 LuxeDrive. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
