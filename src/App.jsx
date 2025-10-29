 import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import "./App.css";

function Navbar() {
  const location = useLocation();
  const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/events", label: "Events" },
    { path: "/contact", label: "Contact" },
    { path: "/feedback", label: "Feedback" },
    { path: "/help", label: "Help" },
  ];
  const user = localStorage.getItem("user");
  const role = localStorage.getItem("role");

  return (
    <nav className="navbar">
      <h2 className="logo">Event Booking</h2>
      <div>
        {links.map((l) => (
          <Link
            key={l.path}
            to={l.path}
            className={location.pathname === l.path ? "active" : ""}
          >
            {l.label}
          </Link>
        ))}
        {!user && (
          <>
            <Link
              to="/login"
              className={location.pathname === "/login" ? "active" : ""}
            >
              Login
            </Link>
            <Link
              to="/signup"
              className={location.pathname === "/signup" ? "active" : ""}
            >
              Sign Up
            </Link>
          </>
        )}
        {user && (
          <>
            <Link
              to="/user"
              className={location.pathname === "/user" ? "active" : ""}
            >
              Profile
            </Link>
            {role === "admin" && (
              <Link
                to="/organizer"
                className={location.pathname === "/organizer" ? "active" : ""}
              >
                Organizer
              </Link>
            )}
            <button
              onClick={() => {
                localStorage.removeItem("user");
                localStorage.removeItem("role");
                window.location.reload();
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}


function Home() {
  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  return (
    <div className="page">
      <h1>Welcome to Event Booking App 🎟</h1>
      <p>
       Ready for your next adventure? From live concerts to sports matches, workshops, and movie premieres, we’ve got it all!
Browse, book, and enjoy events with zero hassle. Instant confirmation, easy payments, and personalized picks—making every moment unforgettable. Let’s get the fun started!
      </p>
      <img
        src="https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
        alt="Events"
        className="banner"
      />
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h2>About Us ℹ</h2>
      <p>
        <strong>Welcome to Event Booking App</strong> – your one-stop platform
        for discovering and booking tickets to concerts, sports events,
        workshops, and movie premieres.
      </p>
      <p>
        <strong>Our Mission:</strong> To make event booking simple, fast, and
        reliable.
      </p>
      <p>
        <strong>What We Offer:</strong>
      </p>
      <ul>
        <li>✅ Easy browsing of upcoming events</li>
        <li>✅ Instant ticket booking with secure payment</li>
        <li>✅ Personalized recommendations</li>
        <li>✅ Real-time updates on ticket availability</li>
        <li>✅ Customer support for any queries</li>
      </ul>
      <p>
        <strong>
          Join thousands of happy users and make every event a memorable
          experience! 🎉
        </strong>
      </p>
    </div>
  );
}

function Contact() {
  const [msg, setMsg] = useState("");
  const handleSubmit = () => {
    let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
    contacts.push(msg);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    alert("Message saved!");
    setMsg("");
  };
  return (
    <div className="page">
      <h2>📞 Contact Us</h2>
      <textarea
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Enter your message"
      />
      <br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

function Feedback() {
  const [feedback, setFeedback] = useState("");
  const handleSubmit = () => {
    let fb = JSON.parse(localStorage.getItem("feedback") || "[]");
    fb.push(feedback);
    localStorage.setItem("feedback", JSON.stringify(fb));
    alert("Feedback submitted!");
    setFeedback("");
  };
  return (
    <div className="page">
      <h2>📝 Feedback</h2>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Give us your valuable feedback"
      />
      <p>Your thoughts matter to us! 💡
Tell us what you loved, what we can improve, or any cool ideas you have.
Every suggestion helps us make your next booking smoother, faster, and more fun. We’re listening!</p>
      <br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

function Help() {
  return (
    <div className="page">
      <h2>❓ Help Center</h2>
      <p>
        Need help? Contact us at{" "}
        <a href="mailto:support@eventbooking.com">support@eventbooking.com </a>
             Stuck somewhere? Don’t worry—we’ve got you!

Check our FAQs for quick solutions

Email us at support@eventbooking.com

Our friendly support team is ready to guide you through bookings, payments, or account issues.

Let’s get you back to the fun without a hitch!



Fill in the form below and let’s make your experience even better!
            

      </p>
    </div>
  );
}

function Events() {
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events") || "[]")
  );

  useEffect(() => {
    const defaults = [
      { id: 1, name: "Arijit Singh Live Concert", price: 1200, date: "2025-06-15", location: "Hyderabad" },
      { id: 2, name: "India vs Australia Cricket Match", price: 1500, date: "2025-07-20", location: "Mumbai" },
      { id: 3, name: "Tech Expo 2025", price: 800, date: "2025-08-10", location: "Bangalore" },
      { id: 4, name: "Startup Workshop", price: 500, date: "2025-09-05", location: "Delhi" },
      { id: 5, name: "Movie Premiere: Avengers 5", price: 1000, date: "2025-10-01", location: "Chennai" },
      { id: 6, name: "Jazz Night with Miles Davis Tribute", price: 900, date: "2025-11-12", location: "Pune" },
      { id: 7, name: "Football World Cup Qualifier", price: 1800, date: "2025-12-05", location: "Kolkata" },
      { id: 8, name: "AI Conference 2025", price: 1200, date: "2026-01-15", location: "Ahmedabad" },
      { id: 9, name: "Entrepreneurship Summit", price: 700, date: "2026-02-20", location: "Jaipur" },
      { id: 10, name: "Comedy Show: Stand-Up Special", price: 600, date: "2026-03-10", location: "Surat" },
      { id: 11, name: "Rock Band Festival", price: 1400, date: "2026-04-25", location: "Nagpur" },
      { id: 12, name: "Tennis Open Championship", price: 2000, date: "2026-05-30", location: "Indore" },
      { id: 13, name: "Blockchain Workshop", price: 850, date: "2026-06-18", location: "Lucknow" },
      { id: 14, name: "Marketing Masterclass", price: 550, date: "2026-07-22", location: "Bhopal" },
      { id: 15, name: "Theater Play: Hamlet Revival", price: 750, date: "2026-08-14", location: "Patna" },
      { id: 16, name: "Classical Music Evening", price: 1100, date: "2026-09-05", location: "Vadodara" },
      { id: 17, name: "Basketball Championship", price: 1600, date: "2026-10-10", location: "Coimbatore" },
      { id: 18, name: "Cybersecurity Seminar", price: 950, date: "2026-11-15", location: "Visakhapatnam" },
      { id: 19, name: "Finance Workshop", price: 650, date: "2026-12-20", location: "Ranchi" },
      { id: 20, name: "Magic Show Extravaganza", price: 800, date: "2027-01-25", location: "Guwahati" },
      { id: 21, name: "Pop Music Festival", price: 1300, date: "2027-02-28", location: "Chandigarh" },
      { id: 22, name: "Hockey World League", price: 1700, date: "2027-03-15", location: "Raipur" },
      { id: 23, name: "Data Science Bootcamp", price: 1000, date: "2027-04-10", location: "Dehradun" },
      { id: 24, name: "Leadership Conference", price: 750, date: "2027-05-05", location: "Shimla" },
      { id: 25, name: "Dance Performance: Bollywood Nights", price: 900, date: "2027-06-20", location: "Amritsar" },
      { id: 26, name: "Indie Music Fest", price: 1150, date: "2027-07-15", location: "Mysore" },
      { id: 27, name: "Marathon 2027", price: 500, date: "2027-08-10", location: "Nagpur" },
      { id: 28, name: "Renewable Energy Summit", price: 1100, date: "2027-09-25", location: "Pune" },
      { id: 29, name: "Small Business Expo", price: 650, date: "2027-10-04", location: "Surat" },
      { id: 30, name: "International Film Festival", price: 1250, date: "2027-11-11", location: "Kochi" },
      { id: 31, name: "Yoga and Wellness Retreat", price: 900, date: "2027-12-01", location: "Rishikesh" },
      { id: 32, name: "Photography Workshop", price: 700, date: "2028-01-14", location: "Shimla" },
      { id: 33, name: "Wine Tasting Event", price: 1100, date: "2028-02-20", location: "Nashik" },
      { id: 34, name: "City Art Walk", price: 400, date: "2028-03-12", location: "Chennai" },
      { id: 35, name: "Tech Startup Pitch", price: 600, date: "2028-04-22", location: "Ahmedabad" }
    ];
    if (!localStorage.getItem("events")) {
      localStorage.setItem("events", JSON.stringify(defaults));
      setEvents(defaults);
    }
  }, []);

  const user = localStorage.getItem("user");

  return (
    <div className="page">
      <ul className="event-list">
        {events.map((e) => (
          <li key={e.id}>
            <strong>{e.name}</strong> - ₹{e.price} | {e.date} |{" "}
            {e.location}{" "}
            {user ? (
              <Link to={`/events/${e.id}`} className="book-btn">
                Book
              </Link>
            ) : (
              <span
                className="book-btn"
                style={{ cursor: "not-allowed", color: "#ccc" }}
                title="Login or Signup to Book"
              >
                <Link to="/login" style={{ color: "#fff" }}>
                  Login to Book
                </Link>
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}


function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      alert("Please log in to view event details and book tickets.");
      navigate("/login");
      return;
    }

    const events = JSON.parse(localStorage.getItem("events") || "[]");
    const found = events.find((e) => e.id === parseInt(id, 10));
    setEvent(found);
  }, [id, navigate]);

  const handleBook = (quick = false) => {
    const userEmail = localStorage.getItem("user");
    if (!userEmail) {
      alert("Please log in to book this event.");
      navigate("/login");
      return;
    }
    if (!event) return;

    // Check if user is registered users with password
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (!users.find((u) => u.email === userEmail)) {
      alert("Please sign up and log in to book events.");
      navigate("/login");
      return;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    bookings.push({
      eventId: event.id,
      eventName: event.name,
      eventPrice: event.price,
      userEmail,
      paid: false,
      date: event.date,
    });
    localStorage.setItem("bookings", JSON.stringify(bookings));

    if (Notification.permission === "granted") {
      new Notification(`Booking Confirmed: ${event.name}`, {
        body: "Check your dashboard for details.",
      });
    }
    setTimeout(() => {
      if (Notification.permission === "granted") {
        new Notification(`Reminder: ${event.name} is coming up!`, {
          body: `Event on ${event.date}.`,
        });
      }
    }, 5000); // Mock reminder after 5 seconds

    if (quick) {
      navigate("/payment");
    } else {
      alert("Booking added! Proceed to payment.");
      navigate("/payment");
    }
  };

  if (!event) return <p>Event not found</p>;

  return (
    <div className="page">
      <h2>{event.name}</h2>
      <p>Price: ₹{event.price}</p>
      <p>Location: {event.location}</p>
      <p>Date: {event.date}</p>
      <button onClick={() => handleBook(false)}>Proceed to Payment</button>
      <button onClick={() => handleBook(true)}>Quick Book & Pay</button>
    </div>
  );
}

function Payment() {
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  const userEmail = localStorage.getItem("user");
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const latestBooking = bookings.find(
    (b) => b.userEmail === userEmail && !b.paid
  );

  const handlePay = () => {
  if (!latestBooking) {
    alert("No booking found or already paid!");
    return;
  }
  if (!cardNumber || !expiry || !cvv) {
    alert("Please fill in all payment details.");
    return;
  }
  if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
    alert("Invalid card number.");
    return;
  }
  if (cvv.length !== 3 || !/^\d+$/.test(cvv)) {
    alert("Invalid CVV.");
    return;
  }
  setProcessing(true);
  setTimeout(() => {
    latestBooking.paid = true;
    const updatedBookings = bookings.map((b) =>
      b.eventId === latestBooking.eventId && b.userEmail === userEmail
        ? latestBooking
        : b
    );
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
    if (Notification.permission === "granted") {
      new Notification("Payment Successful!", {
        body: `Your ticket for ${latestBooking.eventName} is confirmed.`,
      });
    }
    alert(`Payment Successful ✅ for ${latestBooking.eventName}`);
    setProcessing(false);
    navigate("/user");
  }, 2000); // Mock processing delay
};

if (!latestBooking)
  return (
    <div className="page">
      <h2>💳 Payment</h2>
      <p>No booking selected or already paid.</p>
    </div>
  );

return (
  <div className="page">
    <h2>💳 Secure Payment</h2>
    <p>
      Event: <strong>{latestBooking.eventName}</strong>
    </p>
    <p>
      Amount: <strong>₹{latestBooking.eventPrice}</strong>
    </p>
    <input
      type="text"
      placeholder="Card Number (16 digits)"
      value={cardNumber}
      onChange={(e) => setCardNumber(e.target.value)}
      maxLength="16"
    />
    <input
      type="month"
      placeholder="Expiry (MM/YYYY)"
      value={expiry}
      onChange={(e) => setExpiry(e.target.value)}
    />
    <input
      type="password"
      placeholder="CVV (3 digits)"
      value={cvv}
      onChange={(e) => setCvv(e.target.value)}
      maxLength="3"
    />
    <br />
    <button onClick={handlePay} disabled={processing}>
      {processing ? "Processing..." : "Pay Now"}
    </button>
  </div>
);
}

function UserDashboard() {
  const [bookings, setBookings] = useState([]);
  const userEmail = localStorage.getItem("user");
  const navigate = useNavigate();

  useEffect(() => {
    if (!userEmail) {
      navigate("/login");
      return;
    }
    const allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    const userBookings = allBookings.filter((b) => b.userEmail === userEmail);
    setBookings(userBookings);
  }, [userEmail, navigate]);

  if (!userEmail)
    return (
      <div className="page">
        <p>Please log in to view your bookings.</p>
      </div>
    );

  return (
    <div className="page">
      <h2>Your Bookings</h2>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="booking-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Price (₹)</th>
              <th>Date</th>
              <th>Paid</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, idx) => (
              <tr key={idx}>
                <td>{b.eventName}</td>
                <td>{b.eventPrice}</td>
                <td>{b.date}</td>
                <td>{b.paid ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Organizer() {
  const [events, setEvents] = useState(
    JSON.parse(localStorage.getItem("events") || "[]")
  );
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      alert("Access denied. Admins only.");
      navigate("/");
    }
  }, [navigate]);

  const handleAddEvent = () => {
    if (!name || !price || !date || !location) {
      alert("Please fill all fields.");
      return;
    }
    const newEvent = {
      id:
        events.length === 0
          ? 1
          : Math.max(...events.map((e) => e.id)) + 1,
      name,
      price: parseInt(price, 10),
      date,
      location,
    };
    const updatedEvents = [...events, newEvent];
    localStorage.setItem("events", JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
    alert("Event added.");
    setName("");
    setPrice("");
    setDate("");
    setLocation("");
  };

  const locations = [
    "Hyderabad",
    "Mumbai",
    "Bangalore",
    "Delhi",
    "Chennai",
    "Pune",
    "Kolkata",
    "Ahmedabad",
    "Jaipur",
    "Surat",
    "Nagpur",
    "Indore",
    "Lucknow",
    "Bhopal",
    "Patna",
    "Vadodara",
    "Coimbatore",
    "Visakhapatnam",
    "Ranchi",
    "Guwahati",
    "Chandigarh",
    "Raipur",
    "Dehradun",
    "Shimla",
    "Amritsar",
    "Mysore",
    "Kochi",
    "Rishikesh",
    "Nashik",
  ];

  return (
    <div className="page">
      <h2>Organizer: Add New Event</h2>
      <input
        type="text"
        placeholder="Event Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        min="0"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <select
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      >
        <option value="">Select Location</option>
        {locations.map((l) => (
          <option key={l} value={l}>
            {l}
          </option>
        ))}
      </select>
      <br />
      <button onClick={handleAddEvent}>Add Event</button>
      <h3>Existing Events</h3>
      <ul>
        {events.map((e) => (
          <li key={e.id}>
            {e.name} - ₹{e.price} | {e.date} | {e.location}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Login() {
  const [emailOrId, setEmailOrId] = useState("");
  const [password, setPassword] = useState("");
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const navigate = useNavigate();

  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const handleLogin = () => {
    if (isAdminLogin) {
      // Admin login requires Id and password
      if (emailOrId === "admin" && password === "admin123") {
        localStorage.setItem("user", "admin@admin.com");
        localStorage.setItem("role", "admin");
        alert("Admin login successful");
        navigate("/");
      } else {
        alert("Incorrect admin credentials");
      }
    } else {
      // User login with email and password
      if (!emailOrId || !password) {
        alert("Please enter email and password");
        return;
      }
      const user = users.find(
        (u) => u.email === emailOrId && u.password === password
      );
      if (user) {
        localStorage.setItem("user", emailOrId);
        localStorage.setItem("role", "user");
        alert("User login successful");
        navigate("/");
      } else {
        alert("Invalid email or password");
      }
    }
  };

  return (
    <div className="page">
      <h2>{isAdminLogin ? "Admin Login" : "User Login"}</h2>
      <label>
        {isAdminLogin ? "Admin ID:" : "Email:"}
        <input
          type="text"
          value={emailOrId}
          onChange={(e) => setEmailOrId(e.target.value)}
          placeholder={isAdminLogin ? "admin" : "user@example.com"}
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={isAdminLogin ? "admin123" : "Your password"}
        />
      </label>
      <button onClick={handleLogin}>Login</button>
      <br />
      <button onClick={() => setIsAdminLogin(!isAdminLogin)}>
        Switch to {isAdminLogin ? "User" : "Admin"} Login
      </button>
    </div>
  );
}

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!email || !password || !passwordConfirm) {
      alert("Please fill all fields");
      return;
    }
    if (password !== passwordConfirm) {
      alert("Passwords do not match");
      return;
    }
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === email)) {
      alert("Email already registered");
      return;
    }
    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="page">
      <h2>Sign Up</h2>
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="password"
        placeholder="Confirm password"
        value={passwordConfirm}
        onChange={(e) => setPasswordConfirm(e.target.value)}
      />
      <br />
      <button onClick={handleSignup}>Sign Up</button>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/help" element={<Help />} />

        <Route path="/events" element={<Events />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/payment" element={<Payment />} />

        <Route path="/user" element={<UserDashboard />} />
        <Route path="/organizer" element={<Organizer />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="*"
          element={
            <div className="page">
              <p>Page Not Found</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

