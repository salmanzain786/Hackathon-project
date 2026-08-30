
import { app } from "./firebase-config.js";

import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";




const auth = getAuth(app);
const db = getFirestore(app);




const providers = [

    {
        id: "provider-1",
        name: "Ali Electric Services",
        category: "Electrician",
        location: "North Karachi",
        experience: "5 Years Experience",
        price: "From Rs. 1,500",
        rating: 4.8,
        image: "assets/images/electronic.avif"
    },

    {
        id: "provider-2",
        name: "Ahmed Plumbing",
        category: "Plumber",
        location: "Gulshan-e-Iqbal",
        experience: "7 Years Experience",
        price: "From Rs. 1,200",
        rating: 4.7,
        image: "assets/images/plumber.avif"
    },

    {
        id: "provider-3",
        name: "Sana Cleaning Services",
        category: "Cleaning",
        location: "Nazimabad",
        experience: "4 Years Experience",
        price: "From Rs. 1,000",
        rating: 4.9,
        image: "assets/images/cleaning.avif"
    },

    {
        id: "provider-4",
        name: "Hamza AC Care",
        category: "AC Repair",
        location: "FB Area",
        experience: "6 Years Experience",
        price: "From Rs. 1,800",
        rating: 4.6,
        image: "assets/images/ac.avif"
    },

    {
        id: "provider-5",
        name: "Usman Home Paint",
        category: "Painter",
        location: "North Nazimabad",
        experience: "8 Years Experience",
        price: "From Rs. 2,000",
        rating: 4.8,
        image: "assets/images/home-print.avif"
    },

    {
        id: "provider-6",
        name: "Zara Beauty Services",
        category: "Beauty",
        location: "Gulshan-e-Iqbal",
        experience: "5 Years Experience",
        price: "From Rs. 1,500",
        rating: 4.9,
        image: "assets/images/beauty.avif"
    }

];




const params =
    new URLSearchParams(window.location.search);

const providerId =
    params.get("provider");


const provider =
    providers.find(
        item => item.id === providerId
    );




const providerSummary =
    document.getElementById("providerSummary");

const serviceInput =
    document.getElementById("service");

const bookingForm =
    document.getElementById("bookingForm");

const message =
    document.getElementById("bookingMessage");



if (!provider) {

    providerSummary.innerHTML = `

        <div class="alert alert-danger">

            Provider information not found.

        </div>

    `;

    bookingForm.style.display = "none";

} else {

    providerSummary.innerHTML = `

        <div class="d-flex align-items-center gap-3">

            <img
                src="${provider.image}"
                alt="${provider.name}"
                class="booking-provider-image">

            <div>

                <span class="provider-category">
                    ${provider.category}
                </span>

                <h5 class="fw-bold mt-2 mb-1">
                    ${provider.name}
                </h5>

                <small class="text-muted">

                    <i class="bi bi-geo-alt-fill"></i>

                    ${provider.location}

                </small>

            </div>

        </div>

    `;


    serviceInput.value =
        provider.category;

}



const dateInput =
    document.getElementById("bookingDate");


const today =
    new Date().toISOString().split("T")[0];


dateInput.min = today;


let currentUser = null;


onAuthStateChanged(auth, (user) => {

    if (!user) {

        alert(
            "Please login before booking a service."
        );

        window.location.href =
            `login.html?redirect=booking.html?provider=${providerId}`;

        return;

    }

    currentUser = user;

});




bookingForm.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();


        /* Check login */

        if (!currentUser) {

            message.innerHTML = `

                <div class="alert alert-danger">

                    Please login before submitting
                    a booking.

                </div>

            `;

            return;

        }


    

        const date =
            document.getElementById(
                "bookingDate"
            ).value;

        const time =
            document.getElementById(
                "bookingTime"
            ).value;

        const location =
            document.getElementById(
                "location"
            ).value.trim();

        const description =
            document.getElementById(
                "description"
            ).value.trim();


     

        if (
            !date ||
            !time ||
            !location ||
            !description
        ) {

            message.innerHTML = `

                <div class="alert alert-danger">

                    Please fill all required fields.

                </div>

            `;

            return;

        }


    

        if (date < today) {

            message.innerHTML = `

                <div class="alert alert-danger">

                    Please select today or a future date.

                </div>

            `;

            return;

        }


        try {


            const bookingId =
                "QS-" +
                Date.now().toString(36).toUpperCase() +
                "-" +
                Math.random()
                    .toString(36)
                    .substring(2, 7)
                    .toUpperCase();



            await addDoc(
                collection(db, "bookings"),
                {

                    bookingId: bookingId,

                    customerId:
                        currentUser.uid,

                    customerEmail:
                        currentUser.email,

                    providerId:
                        provider.id,

                    providerName:
                        provider.name,

                    service:
                        provider.category,

                    date:
                        date,

                    time:
                        time,

                    location:
                        location,

                    description:
                        description,

                    status:
                        "pending",

                    createdAt:
                        serverTimestamp()

                }
            );


            

            message.innerHTML = `

                <div class="alert alert-success">

                    <h5 class="fw-bold">
                        Booking Submitted! 🎉
                    </h5>

                    <p class="mb-2">
                        Your booking request has been
                        sent to the provider.
                    </p>

                    <strong>
                        Booking ID:
                        ${bookingId}
                    </strong>

                </div>

            `;


            bookingForm.reset();

            serviceInput.value =
                provider.category;



            setTimeout(() => {

                window.location.href =
                    "customer-dashboard.html";

            }, 2500);


        } catch (error) {

            console.error(
                "BOOKING ERROR:",
                error
            );


            message.innerHTML = `

                <div class="alert alert-danger">

                    Unable to submit booking.
                    Please try again.

                </div>

            `;

        }

    }
);

