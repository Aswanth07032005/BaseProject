import React from "react";
import "./Home.css";

import { TbStethoscope } from "react-icons/tb";
import { MdCreditCard } from "react-icons/md";
import { FaUserMd } from "react-icons/fa";
import { MdEventAvailable } from "react-icons/md";
import { FaCalendarCheck } from "react-icons/fa";
import { MdNotificationsActive } from "react-icons/md";
import { BsChatDotsFill } from "react-icons/bs";

function Home() {
  return (
    <section className="home">

      <div className="home-container">

        {/* LEFT SIDE */}

        <div className="home-left">

          <h1>Doctor appointments at your fingertips</h1>

          <p>
            Find your doctor, check availability, and book easily.
            Avoid long queues and phone calls.
          </p>

          <div className="rating">
            <span>✔ 100% Verified Doctors</span>
            <span>⭐ 4.8/5 Patient Rating</span>
          </div>

          <div className="home-buttons">
            <button className="primary-btn">
              <MdCreditCard /> Book Appointment
            </button>

            <button className="secondary-btn">
              <TbStethoscope /> For Clinics & Doctors
            </button>
          </div>

          {/* STEPS */}

          <div className="steps">

            <div className="step">
              <FaUserMd /> Find Doctor
            </div>

            <div className="arrow">→</div>

            <div className="step">
              <MdEventAvailable /> Check Availability
            </div>

            <div className="arrow">→</div>

            <div className="step">
              <FaCalendarCheck /> Book Instantly
            </div>

            <div className="arrow">→</div>

            <div className="step">
              <MdNotificationsActive /> Get Reminder
            </div>

            <div className="arrow">→</div>

            <div className="step">
              <BsChatDotsFill /> Chat with Doctor
            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="home-right">

          <img
            src="https://oasyseducation.com/wp-content/uploads/2025/05/PG-Admission-in-India-1.jpg"
            alt="doctor"
          />

          <div className="mobile-auth">
            <button className="signup">Sign Up</button>
            <button className="login">Log In</button>
            <button className="guest">Continue as Guest</button>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;