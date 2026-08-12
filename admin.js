// ==========================================
// AL NOOR ADMIN DASHBOARD
// ==========================================


// ==========================================
// CHECK ADMIN LOGIN
// ==========================================

const adminToken = localStorage.getItem("adminToken");


// Agar login nahi hai to login page par bhejo
if (!adminToken) {

    window.location.href = "admin-login.html";

}


// ==========================================
// LOGOUT
// ==========================================

const logoutButton =
    document.getElementById("logoutButton");


if (logoutButton) {

    logoutButton.addEventListener("click", () => {

        localStorage.removeItem("adminToken");

        window.location.href = "admin-login.html";

    });

}


// ==========================================
// LOAD BOOKINGS
// ==========================================

async function loadBookings() {

    const bookingTable =
        document.getElementById("bookingTable");

    const bookingCount =
        document.getElementById("bookingCount");


    try {

        const response = await fetch(
            "http://localhost:5000/api/bookings",
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${adminToken}`
                }
            }
        );


        // Token invalid
        if (
            response.status === 401 ||
            response.status === 403
        ) {

            localStorage.removeItem("adminToken");

            window.location.href = "admin-login.html";

            return;

        }


        const data = await response.json();


        // Count
        bookingCount.textContent =
            data.count || 0;


        // No bookings
        if (
            !data.bookings ||
            data.bookings.length === 0
        ) {

            bookingTable.innerHTML = `
                <tr>
                    <td colspan="5">
                        No bookings found.
                    </td>
                </tr>
            `;

            return;

        }


        // Display bookings
        bookingTable.innerHTML =
            data.bookings.map((booking) => {

                return `
                    <tr>

                        <td>
                            ${booking.name || "-"}
                        </td>

                        <td>
                            ${booking.email || "-"}
                        </td>

                        <td>
                            ${booking.destination || "-"}
                        </td>

                        <td>
                            ${booking.travelDate || "-"}
                        </td>

                        <td>
                            ${booking.travelers || "-"}
                        </td>

                    </tr>
                `;

            }).join("");


    } catch (error) {

        console.error(
            "Bookings Error:",
            error
        );


        bookingTable.innerHTML = `
            <tr>
                <td colspan="5">
                    Failed to load bookings.
                </td>
            </tr>
        `;

    }

}


// ==========================================
// LOAD CONTACTS
// ==========================================

async function loadContacts() {

    const contactTable =
        document.getElementById("contactTable");

    const contactCount =
        document.getElementById("contactCount");


    try {

        const response = await fetch(
            "http://localhost:5000/api/contacts",
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${adminToken}`
                }
            }
        );


        // Token invalid
        if (
            response.status === 401 ||
            response.status === 403
        ) {

            localStorage.removeItem("adminToken");

            window.location.href = "admin-login.html";

            return;

        }


        const data = await response.json();


        // Count
        contactCount.textContent =
            data.count || 0;


        // No messages
        if (
            !data.contacts ||
            data.contacts.length === 0
        ) {

            contactTable.innerHTML = `
                <tr>
                    <td colspan="4">
                        No contact messages found.
                    </td>
                </tr>
            `;

            return;

        }


        // Display contacts
        contactTable.innerHTML =
            data.contacts.map((contact) => {

                return `
                    <tr>

                        <td>
                            ${contact.name || "-"}
                        </td>

                        <td>
                            ${contact.email || "-"}
                        </td>

                        <td>
                            ${contact.subject || "-"}
                        </td>

                        <td>
                            ${contact.message || "-"}
                        </td>

                    </tr>
                `;

            }).join("");


    } catch (error) {

        console.error(
            "Contacts Error:",
            error
        );


        contactTable.innerHTML = `
            <tr>
                <td colspan="4">
                    Failed to load messages.
                </td>
            </tr>
        `;

    }

}


// ==========================================
// LOAD SUBSCRIBERS
// ==========================================

async function loadSubscribers() {

    const subscriberTable =
        document.getElementById("subscriberTable");

    const subscriberCount =
        document.getElementById("subscriberCount");


    try {

        const response = await fetch(
            "http://localhost:5000/api/subscribers",
            {
                method: "GET",

                headers: {
                    "Authorization": `Bearer ${adminToken}`
                }
            }
        );


        // Token invalid
        if (
            response.status === 401 ||
            response.status === 403
        ) {

            localStorage.removeItem("adminToken");

            window.location.href = "admin-login.html";

            return;

        }


        const data = await response.json();


        // Count
        subscriberCount.textContent =
            data.count || 0;


        // No subscribers
        if (
            !data.subscribers ||
            data.subscribers.length === 0
        ) {

            subscriberTable.innerHTML = `
                <tr>
                    <td colspan="2">
                        No subscribers found.
                    </td>
                </tr>
            `;

            return;

        }


        // Display subscribers
        subscriberTable.innerHTML =
            data.subscribers.map((subscriber) => {

                const date = subscriber.createdAt
                    ? new Date(
                        subscriber.createdAt
                    ).toLocaleDateString()
                    : "-";


                return `
                    <tr>

                        <td>
                            ${subscriber.email || "-"}
                        </td>

                        <td>
                            ${date}
                        </td>

                    </tr>
                `;

            }).join("");


    } catch (error) {

        console.error(
            "Subscribers Error:",
            error
        );


        subscriberTable.innerHTML = `
            <tr>
                <td colspan="2">
                    Failed to load subscribers.
                </td>
            </tr>
        `;

    }

}


// ==========================================
// LOAD EVERYTHING
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadBookings();

        loadContacts();

        loadSubscribers();

    }
);