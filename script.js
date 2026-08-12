// ==========================================
// AL NOOR TRAVEL AGENCY - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // MOBILE MENU
    // ==========================================

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");

            const icon = menuBtn.querySelector("i");

            if (navLinks.classList.contains("show")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");
            } else {
                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            }
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("show");

                const icon = menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");
            });
        });
    }


    // ==========================================
    // BOOKING MODAL
    // ==========================================

    const bookingModal = document.getElementById("bookingModal");
    const closeBooking = document.getElementById("closeBooking");

    const bookButtons = document.querySelectorAll(
        ".book-btn, .nav-book-btn"
    );

    bookButtons.forEach((button) => {

        button.addEventListener("click", (event) => {

            event.preventDefault();

            if (bookingModal) {
                bookingModal.classList.add("active");
                document.body.classList.add("modal-open");
            }

        });

    });


    // Close booking modal

    if (closeBooking) {

        closeBooking.addEventListener("click", () => {

            bookingModal.classList.remove("active");
            document.body.classList.remove("modal-open");

        });

    }


    // Click outside modal

    if (bookingModal) {

        bookingModal.addEventListener("click", (event) => {

            if (event.target === bookingModal) {

                bookingModal.classList.remove("active");
                document.body.classList.remove("modal-open");

            }

        });

    }


    // Escape key

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            bookingModal &&
            bookingModal.classList.contains("active")
        ) {

            bookingModal.classList.remove("active");
            document.body.classList.remove("modal-open");

        }

    });


    // ==========================================
    // BOOKING FORM
    // ==========================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const submitButton =
                bookingForm.querySelector(".booking-submit");

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const destination =
                document.getElementById("destination").value.trim();

            const travelDate =
                document.getElementById("travelDate").value;

            const travelers =
                document.getElementById("travelers").value;

            const message =
                document.getElementById("message").value.trim();


            if (
                !name ||
                !email ||
                !phone ||
                !destination ||
                !travelDate ||
                !travelers
            ) {

                alert("Please fill all required fields.");
                return;

            }


            submitButton.disabled = true;

            submitButton.innerHTML = `
                <i class="fa-solid fa-spinner fa-spin"></i>
                Sending...
            `;


            try {

                const response = await fetch(
                    "http://localhost:5000/api/bookings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            name,
                            email,
                            phone,
                            destination,
                            travelDate,
                            travelers: Number(travelers),
                            message
                        })
                    }
                );


                const data = await response.json();


                if (!response.ok) {

                    throw new Error(
                        data.message || "Booking failed"
                    );

                }


                alert(
                    "Booking submitted successfully! ✅\n\n" +
                    "Thank you " +
                    name +
                    ". AL NOOR Travel Agency will contact you soon."
                );


                bookingForm.reset();

                bookingModal.classList.remove("active");

                document.body.classList.remove("modal-open");


            } catch (error) {

                console.error("Booking Error:", error);

                alert(
                    "Booking could not be submitted ❌\n\n" +
                    "Please make sure your backend server is running."
                );

            } finally {

                submitButton.disabled = false;

                submitButton.innerHTML = `
                    Submit Booking
                    <i class="fa-solid fa-arrow-right"></i>
                `;

            }

        });

    }


    // ==========================================
    // NEWSLETTER
    // ==========================================

    const newsletterForm =
        document.getElementById("newsletterForm");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", async (event) => {

            event.preventDefault();

            const emailInput =
                document.getElementById("subscriberEmail");

            const email =
                emailInput.value.trim();


            if (!email) {

                alert("Please enter your email.");

                return;

            }


            try {

                const response = await fetch(
                    "http://localhost:5000/api/subscribers",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify({
                            email: email
                        })
                    }
                );


                const data = await response.json();


                if (response.ok) {

                    alert("Subscribed successfully ✅");

                    newsletterForm.reset();

                } else {

                    alert(
                        data.message ||
                        "Something went wrong ❌"
                    );

                }


            } catch (error) {

                console.error(
                    "Newsletter Error:",
                    error
                );

                alert(
                    "Backend connection failed ❌"
                );

            }

        });

    }


    // ==========================================
    // CONTACT FORM
    // ==========================================

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            async (event) => {

                event.preventDefault();


                const name =
                    document.getElementById(
                        "contactName"
                    ).value.trim();

                const email =
                    document.getElementById(
                        "contactEmail"
                    ).value.trim();

                const subject =
                    document.getElementById(
                        "contactSubject"
                    ).value.trim();

                const message =
                    document.getElementById(
                        "contactMessage"
                    ).value.trim();


                try {

                    const response = await fetch(
                        "http://localhost:5000/api/contacts",
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body: JSON.stringify({
                                name,
                                email,
                                subject,
                                message
                            })
                        }
                    );


                    const data =
                        await response.json();


                    if (response.ok) {

                        alert(
                            "Message sent successfully ✅"
                        );

                        contactForm.reset();

                    } else {

                        alert(
                            data.message ||
                            "Something went wrong ❌"
                        );

                    }


                } catch (error) {

                    console.error(
                        "Contact Error:",
                        error
                    );

                    alert(
                        "Backend connection failed ❌"
                    );

                }

            }
        );

    }

});