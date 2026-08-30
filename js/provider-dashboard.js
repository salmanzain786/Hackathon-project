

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
    updateDoc,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


//    FIREBASE


const auth = getAuth(app);
const db = getFirestore(app);



//    ELEMENTS


const bookingsContainer =
    document.getElementById("bookingsContainer");

const dashboardMessage =
    document.getElementById("dashboardMessage");

const providerName =
    document.getElementById("providerName");

const logoutBtn =
    document.getElementById("logoutBtn");


let currentUser = null;
let currentProviderId = null;



//    AUTH CHECK


onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href =
            "login.html";

        return;

    }


    try {

        currentUser = user;


       
        //    GET USER PROFILE
      

        const userRef =
            doc(
                db,
                "users",
                user.uid
            );


        const userSnapshot =
            await getDoc(userRef);


        if (!userSnapshot.exists()) {

            showError(
                "Provider profile not found."
            );

            return;

        }


        const userData =
            userSnapshot.data();


       
        //    CHECK ROLE
   

        if (userData.role !== "provider") {

            showError(
                "This account is not registered as a service provider."
            );

            return;

        }


       
        //    PROVIDER NAME
       

        if (providerName) {

            providerName.textContent =
                userData.name ||
                user.displayName ||
                user.email;

        }


      

        currentProviderId =
            userData.providerId ||
            "provider-1";


        await loadBookings();


    } catch (error) {

        console.error(
            "PROVIDER DASHBOARD ERROR:",
            error
        );


        showError(
            "Unable to load provider dashboard."
        );

    }

});




function showError(text) {

    if (dashboardMessage) {

        dashboardMessage.innerHTML = `

            <div class="alert alert-danger">

                <strong>
                    ${text}
                </strong>

            </div>

        `;

    }

}



async function loadBookings() {

    try {

        if (bookingsContainer) {

            bookingsContainer.innerHTML = `

                <div class="text-center py-4">

                    <div
                        class="spinner-border text-primary"
                        role="status">
                    </div>

                    <p class="text-muted mt-3">

                        Loading incoming bookings...

                    </p>

                </div>

            `;

        }


      

        const bookingsQuery =
            query(
                collection(
                    db,
                    "bookings"
                ),
                where(
                    "providerId",
                    "==",
                    currentProviderId
                )
            );


        const snapshot =
            await getDocs(
                bookingsQuery
            );


        /* Clear */

        bookingsContainer.innerHTML = "";


        if (dashboardMessage) {

            dashboardMessage.innerHTML = "";

        }



        if (snapshot.empty) {

            bookingsContainer.innerHTML = `

                <div class="text-center py-5">

                    <i class="bi bi-calendar-check
                              display-3 text-muted"></i>

                    <h4 class="fw-bold mt-3">

                        No Incoming Bookings

                    </h4>

                    <p class="text-muted">

                        New customer requests
                        will appear here.

                    </p>

                </div>

            `;

            return;

        }


     

        const bookings = [];


        snapshot.forEach((bookingDoc) => {

            bookings.push({

                id:
                    bookingDoc.id,

                data:
                    bookingDoc.data()

            });

        });


    

        bookings.sort((a, b) => {

            const timeA =
                a.data.createdAt?.seconds || 0;

            const timeB =
                b.data.createdAt?.seconds || 0;

            return timeB - timeA;

        });


        

        bookings.forEach((booking) => {

            bookingsContainer.innerHTML +=
                createBookingCard(
                    booking.id,
                    booking.data
                );

        });


        attachButtonEvents();


    } catch (error) {

        console.error(
            "PROVIDER DASHBOARD ERROR:",
            error
        );


        showError(
            "Unable to load incoming bookings. Please refresh the page."
        );

    }

}




function createBookingCard(
    documentId,
    booking
) {

    const status =
        booking.status || "pending";


 

    let statusClass =
        "status-pending";


    if (status === "accepted") {

        statusClass =
            "status-accepted";

    }


    if (status === "in-progress") {

        statusClass =
            "status-progress";

    }


    if (status === "completed") {

        statusClass =
            "status-completed";

    }


    if (status === "rejected") {

        statusClass =
            "status-rejected";

    }


    const formattedStatus =
        status
            .replace("-", " ")
            .replace(
                /\b\w/g,
                char =>
                    char.toUpperCase()
            );


    let actionButtons = "";


   

    if (status === "pending") {

        actionButtons = `

            <div class="d-flex gap-2 mt-4">

                <button
                    class="btn btn-success flex-fill accept-btn"
                    data-id="${documentId}">

                    <i class="bi bi-check-lg me-1"></i>

                    Accept

                </button>


                <button
                    class="btn btn-outline-danger flex-fill reject-btn"
                    data-id="${documentId}">

                    <i class="bi bi-x-lg me-1"></i>

                    Reject

                </button>

            </div>

        `;

    }


   

    if (status === "accepted") {

        actionButtons = `

            <button
                class="btn btn-primary w-100 mt-4 progress-btn"
                data-id="${documentId}">

                <i class="bi bi-play-fill me-1"></i>

                Start Service

            </button>

        `;

    }



    if (status === "in-progress") {

        actionButtons = `

            <button
                class="btn btn-success w-100 mt-4 complete-btn"
                data-id="${documentId}">

                <i class="bi bi-check-circle me-1"></i>

                Mark as Completed

            </button>

        `;

    }



    if (status === "completed") {

        actionButtons = `

            <div class="alert alert-success mt-4 mb-0">

                <i class="bi bi-check-circle-fill me-2"></i>

                This service has been completed.

            </div>

        `;

    }


   

    if (status === "rejected") {

        actionButtons = `

            <div class="alert alert-danger mt-4 mb-0">

                <i class="bi bi-x-circle-fill me-2"></i>

                This booking was rejected.

            </div>

        `;

    }


    return `

        <div class="booking-dashboard-card mb-4">

            <div class="row g-4">


                <!-- BOOKING -->

                <div class="col-lg-8">

                    <div class="d-flex
                                justify-content-between
                                align-items-start
                                gap-3">

                        <div>

                            <span class="booking-service">

                                ${booking.service || "Service"}

                            </span>


                            <h4 class="fw-bold mt-2">

                                Customer Request

                            </h4>

                        </div>


                        <span
                            class="booking-status ${statusClass}">

                            ${formattedStatus}

                        </span>

                    </div>


                    <!-- DETAILS -->

                    <div class="booking-details-grid">


                        <div>

                            <small>
                                Booking ID
                            </small>

                            <strong>

                                ${booking.bookingId || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>
                                Customer
                            </small>

                            <strong>

                                ${booking.customerEmail || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>
                                Date
                            </small>

                            <strong>

                                <i class="bi bi-calendar3 me-1"></i>

                                ${booking.date || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>
                                Time
                            </small>

                            <strong>

                                <i class="bi bi-clock me-1"></i>

                                ${booking.time || "N/A"}

                            </strong>

                        </div>


                        <div>

                            <small>
                                Location
                            </small>

                            <strong>

                                <i class="bi bi-geo-alt me-1"></i>

                                ${booking.location || "N/A"}

                            </strong>

                        </div>

                    </div>


                    <!-- DESCRIPTION -->

                    <div class="mt-4">

                        <small class="text-muted">

                            Customer Description

                        </small>


                        <p class="mt-1 mb-0">

                            ${
                                booking.description ||
                                "No description provided."
                            }

                        </p>

                    </div>


                    <!-- ACTIONS -->

                    ${actionButtons}

                </div>



                <!-- PROGRESS -->

                <div class="col-lg-4">

                    <div class="booking-progress-box">

                        <h6 class="fw-bold mb-3">

                            Service Progress

                        </h6>


                        <!-- PENDING -->

                        <div class="progress-step
                            ${stepClass(
                                status,
                                "pending"
                            )}">

                            <span>

                                <i class="bi bi-circle-fill"></i>

                            </span>

                            <div>

                                <strong>
                                    Pending
                                </strong>

                                <small>
                                    New request
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <!-- ACCEPTED -->

                        <div class="progress-step
                            ${stepClass(
                                status,
                                "accepted"
                            )}">

                            <span>

                                <i class="bi bi-circle-fill"></i>

                            </span>

                            <div>

                                <strong>
                                    Accepted
                                </strong>

                                <small>
                                    Request accepted
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <!-- IN PROGRESS -->

                        <div class="progress-step
                            ${stepClass(
                                status,
                                "in-progress"
                            )}">

                            <span>

                                <i class="bi bi-circle-fill"></i>

                            </span>

                            <div>

                                <strong>
                                    In Progress
                                </strong>

                                <small>
                                    Work started
                                </small>

                            </div>

                        </div>


                        <div class="progress-line"></div>


                        <!-- COMPLETED -->

                        <div class="progress-step
                            ${stepClass(
                                status,
                                "completed"
                            )}">

                            <span>

                                <i class="bi bi-circle-fill"></i>

                            </span>

                            <div>

                                <strong>
                                    Completed
                                </strong>

                                <small>
                                    Work finished
                                </small>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    `;

}




function stepClass(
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
        steps.indexOf(
            currentStatus
        );


    const stepIndex =
        steps.indexOf(
            step
        );


    if (
        currentStatus ===
        "rejected"
    ) {

        return step === "pending"
            ? "step-done"
            : "";

    }


    return stepIndex <= currentIndex
        ? "step-done"
        : "";

}



function attachButtonEvents() {




    document
        .querySelectorAll(".accept-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                async () => {

                    await updateBookingStatus(
                        button.dataset.id,
                        "accepted"
                    );

                }
            );

        });




    document
        .querySelectorAll(".reject-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                async () => {

                    await updateBookingStatus(
                        button.dataset.id,
                        "rejected"
                    );

                }
            );

        });




    document
        .querySelectorAll(".progress-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                async () => {

                    await updateBookingStatus(
                        button.dataset.id,
                        "in-progress"
                    );

                }
            );

        });


    /* COMPLETE */

    document
        .querySelectorAll(".complete-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                async () => {

                    await updateBookingStatus(
                        button.dataset.id,
                        "completed"
                    );

                }
            );

        });

}



async function updateBookingStatus(
    documentId,
    newStatus
) {

    try {

        await updateDoc(

            doc(
                db,
                "bookings",
                documentId
            ),

            {
                status: newStatus
            }

        );


        await loadBookings();


    } catch (error) {

        console.error(
            "STATUS UPDATE ERROR:",
            error
        );


        showError(
            "Unable to update booking status."
        );

    }

}



if (logoutBtn) {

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

}

