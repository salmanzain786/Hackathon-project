
import { app } from "./firebase-config.js";

import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    query,
    where,
    getDocs,
    orderBy,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


const auth = getAuth(app);
const db = getFirestore(app);


const bookingsContainer =
    document.getElementById("bookingsContainer");

const dashboardMessage =
    document.getElementById("dashboardMessage");

const customerName =
    document.getElementById("customerName");

const logoutBtn =
    document.getElementById("logoutBtn");


let currentUser = null;


onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";

        return;

    }

    currentUser = user;

    customerName.textContent =
        user.displayName || user.email;

    await loadBookings(user.uid);

});


async function loadBookings(uid) {

    try {

        const bookingsRef =
            collection(db, "bookings");

        const bookingsQuery =
            query(
                bookingsRef,
                where("customerId", "==", uid),
                orderBy("createdAt", "desc")
            );

        const snapshot =
            await getDocs(bookingsQuery);

        bookingsContainer.innerHTML = "";

        if (snapshot.empty) {

            bookingsContainer.innerHTML = `

                <div class="empty-bookings text-center">

                    <div class="empty-icon">

                        <i class="bi bi-calendar-x"></i>

                    </div>

                    <h3 class="fw-bold mt-3">
                        No Bookings Yet
                    </h3>

                    <p class="text-muted">
                        You haven't booked any service yet.
                    </p>

                    <a
                        href="index.html"
                        class="btn btn-primary">

                        Find a Service

                    </a>

                </div>

            `;

            return;

        }


        for (const bookingDoc of snapshot.docs) {

            const booking =
                bookingDoc.data();

            const card =
                await createBookingCard(
                    bookingDoc.id,
                    booking
                );

            bookingsContainer.innerHTML += card;

        }


        attachReviewEvents();


    } catch (error) {

        console.error(
            "CUSTOMER DASHBOARD ERROR:",
            error
        );

        dashboardMessage.innerHTML = `

            <div class="alert alert-danger">

                Unable to load your bookings.

                Please refresh the page.

            </div>

        `;

    }

}



async function createBookingCard(
    documentId,
    booking
) {

    const status =
        booking.status || "pending";


    let statusClass =
        "status-pending";

    let statusIcon =
        "bi-hourglass-split";


    if (status === "accepted") {

        statusClass =
            "status-accepted";

        statusIcon =
            "bi-check-circle";

    }


    if (status === "in-progress") {

        statusClass =
            "status-progress";

        statusIcon =
            "bi-arrow-repeat";

    }


    if (status === "completed") {

        statusClass =
            "status-completed";

        statusIcon =
            "bi-check-circle-fill";

    }


    if (status === "rejected") {

        statusClass =
            "status-rejected";

        statusIcon =
            "bi-x-circle-fill";

    }


    const formattedStatus =
        status
            .replace("-", " ")
            .replace(
                /\b\w/g,
                char => char.toUpperCase()
            );


    let reviewSection = "";


  

    if (status === "completed") {

        const alreadyReviewed =
            await checkExistingReview(
                documentId
            );


        if (alreadyReviewed) {

            reviewSection = `

                <div class="alert alert-success mt-4 mb-0">

                    <i class="bi bi-star-fill me-2"></i>

                    Thank you! You already reviewed
                    this service.

                </div>

            `;

        } else {

            reviewSection = `

                <div class="review-box mt-4">

                    <h6 class="fw-bold mb-3">

                        Rate Your Experience

                    </h6>


                    <div
                        class="rating-stars"
                        data-booking="${documentId}">

                        <button
                            type="button"
                            data-rating="1">
                            ★
                        </button>

                        <button
                            type="button"
                            data-rating="2">
                            ★
                        </button>

                        <button
                            type="button"
                            data-rating="3">
                            ★
                        </button>

                        <button
                            type="button"
                            data-rating="4">
                            ★
                        </button>

                        <button
                            type="button"
                            data-rating="5">
                            ★
                        </button>

                    </div>


                    <textarea
                        class="form-control review-text mt-3"
                        data-booking="${documentId}"
                        rows="3"
                        placeholder="Write your review...">
                    </textarea>


                    <button
                        class="btn btn-primary mt-3 submit-review-btn"
                        data-id="${documentId}"
                        data-provider="${booking.providerId || ""}"
                        data-provider-name="${booking.providerName || ""}"
                        data-service="${booking.service || ""}">

                        <i class="bi bi-send me-1"></i>

                        Submit Review

                    </button>


                    <div
                        class="review-error text-danger mt-2"
                        data-error="${documentId}">
                    </div>

                </div>

            `;

        }

    }


    return `

        <div class="booking-dashboard-card mb-4">

            <div class="row g-4">

                <div class="col-lg-8">

                    <div class="d-flex
                                justify-content-between
                                align-items-start
                                gap-3
                                mb-3">

                        <div>

                            <span class="booking-service">

                                ${booking.service || "Service"}

                            </span>

                            <h4 class="fw-bold mt-2 mb-1">

                                ${booking.providerName || "Provider"}

                            </h4>

                        </div>


                        <span
                            class="booking-status ${statusClass}">

                            <i class="bi ${statusIcon} me-1"></i>

                            ${formattedStatus}

                        </span>

                    </div>


                    <div class="booking-details-grid">

                        <div>

                            <small>Booking ID</small>

                            <strong>

                                ${booking.bookingId || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>Date</small>

                            <strong>

                                ${booking.date || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>Time</small>

                            <strong>

                                ${booking.time || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>Location</small>

                            <strong>

                                ${booking.location || "N/A"}

                            </strong>

                        </div>

                    </div>


                    <div class="mt-4">

                        <small class="text-muted">

                            Description

                        </small>

                        <p class="mb-0 mt-1">

                            ${booking.description ||
                            "No description provided."}

                        </p>

                    </div>


                    ${reviewSection}

                </div>


                <div class="col-lg-4">

                    <div class="booking-progress-box">

                        <h6 class="fw-bold mb-3">

                            Booking Progress

                        </h6>


                        <div class="progress-step
                            ${getStepClass(status, "pending")}">

                            <span>
                                <i class="bi bi-circle-fill"></i>
                            </span>

                            <div>

                                <strong>Pending</strong>

                                <small>
                                    Request submitted
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <div class="progress-step
                            ${getStepClass(status, "accepted")}">

                            <span>
                                <i class="bi bi-circle-fill"></i>
                            </span>

                            <div>

                                <strong>Accepted</strong>

                                <small>
                                    Provider accepted
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <div class="progress-step
                            ${getStepClass(status, "in-progress")}">

                            <span>
                                <i class="bi bi-circle-fill"></i>
                            </span>

                            <div>

                                <strong>In Progress</strong>

                                <small>
                                    Service started
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <div class="progress-step
                            ${getStepClass(status, "completed")}">

                            <span>
                                <i class="bi bi-circle-fill"></i>
                            </span>

                            <div>

                                <strong>Completed</strong>

                                <small>
                                    Service completed
                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    `;

}



async function checkExistingReview(
    bookingId
) {

    const reviewsRef =
        collection(db, "reviews");

    const reviewQuery =
        query(
            reviewsRef,
            where(
                "bookingId",
                "==",
                bookingId
            )
        );

    const snapshot =
        await getDocs(reviewQuery);

    return !snapshot.empty;

}


function attachReviewEvents() {

    document
        .querySelectorAll(".rating-stars")
        .forEach(starBox => {

            const buttons =
                starBox.querySelectorAll(
                    "button"
                );


            buttons.forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const rating =
                            Number(
                                button.dataset.rating
                            );


                        starBox.dataset.selected =
                            rating;


                        buttons.forEach(
                            (star, index) => {

                                star.classList.toggle(
                                    "selected",
                                    index < rating
                                );

                            }
                        );

                    }
                );

            });

        });


    document
        .querySelectorAll(
            ".submit-review-btn"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => submitReview(button)
            );

        });

}




async function submitReview(button) {

    const bookingId =
        button.dataset.id;


    const providerId =
        button.dataset.provider;


    const providerName =
        button.dataset.providerName;


    const service =
        button.dataset.service;


    const starBox =
        document.querySelector(
            `.rating-stars[data-booking="${bookingId}"]`
        );


    const textBox =
        document.querySelector(
            `.review-text[data-booking="${bookingId}"]`
        );


    const errorBox =
        document.querySelector(
            `.review-error[data-error="${bookingId}"]`
        );


    const rating =
        Number(
            starBox?.dataset.selected || 0
        );


    const reviewText =
        textBox?.value.trim() || "";


    errorBox.textContent = "";


    if (rating === 0) {

        errorBox.textContent =
            "Please select a rating.";

        return;

    }


    if (reviewText.length < 3) {

        errorBox.textContent =
            "Please write a short review.";

        return;

    }


    try {

        button.disabled = true;

        button.innerHTML =
            "Submitting...";


        await addDoc(
            collection(db, "reviews"),
            {

                bookingId: bookingId,

                customerId:
                    currentUser.uid,

                customerEmail:
                    currentUser.email,

                providerId:
                    providerId,

                providerName:
                    providerName,

                service:
                    service,

                rating:
                    rating,

                review:
                    reviewText,

                createdAt:
                    serverTimestamp()

            }
        );


        await loadBookings(
            currentUser.uid
        );


    } catch (error) {

        console.error(
            "REVIEW ERROR:",
            error
        );


        errorBox.textContent =
            "Unable to submit review. Please try again.";


        button.disabled = false;

        button.innerHTML =
            '<i class="bi bi-send me-1"></i> Submit Review';

    }

}




function getStepClass(
    currentStatus,
    step
) {

    const steps = [
        "pending",
        "accepted",
        "in-progress",
        "completed"
    ];


    const currentIndex =
        steps.indexOf(currentStatus);


    const stepIndex =
        steps.indexOf(step);


    if (
        currentStatus === "rejected"
    ) {

        return step === "pending"
            ? "step-done"
            : "";

    }


    return stepIndex <= currentIndex
        ? "step-done"
        : "";

}



logoutBtn.addEventListener(
    "click",
    async () => {

        try {

            await signOut(auth);

            window.location.href =
                "login.html";

        } catch (error) {

            console.error(
                "LOGOUT ERROR:",
                error
            );

        }

    }
);

