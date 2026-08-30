

//    FIREBASE


import { app } from "./firebase-config.js";

import {
    getFirestore,
    collection,
    query,
    where,
    getDocs,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.18.0/firebase-firestore.js";


const db = getFirestore(app);



//    PROVIDER DATA


const providers = [

    {
        id: "provider-1",
        name: "Ali Electric Services",
        category: "Electrician",
        location: "North Karachi",
        experience: "5 Years Experience",
        price: "From Rs. 1,500",
        rating: 4.8,
        image: "assets/images/electronic.avif",

        about:
            "Professional electrician providing reliable electrical installation, repair and maintenance services for homes and offices.",

        services: [
            "Electrical Repair",
            "Fan Installation",
            "Switch & Socket Repair",
            "Wiring Services"
        ]
    },

    {
        id: "provider-2",
        name: "Ahmed Plumbing",
        category: "Plumber",
        location: "Gulshan-e-Iqbal",
        experience: "7 Years Experience",
        price: "From Rs. 1,200",
        rating: 4.7,
        image: "assets/images/plumber.avif",

        about:
            "Experienced plumber offering professional plumbing repair, installation and maintenance services.",

        services: [
            "Pipe Repair",
            "Water Leakage",
            "Tap Installation",
            "Bathroom Plumbing"
        ]
    },

    {
        id: "provider-3",
        name: "Sana Cleaning Services",
        category: "Cleaning",
        location: "Nazimabad",
        experience: "4 Years Experience",
        price: "From Rs. 1,000",
        rating: 4.9,
        image: "assets/images/cleaning.avif",

        about:
            "Professional home cleaning service focused on providing clean, fresh and comfortable living spaces.",

        services: [
            "Home Cleaning",
            "Deep Cleaning",
            "Kitchen Cleaning",
            "Office Cleaning"
        ]
    },

    {
        id: "provider-4",
        name: "Hamza AC Care",
        category: "AC Repair",
        location: "FB Area",
        experience: "6 Years Experience",
        price: "From Rs. 1,800",
        rating: 4.6,
        image: "assets/images/ac.avif",

        about:
            "AC repair and maintenance specialist providing reliable cooling solutions for homes and offices.",

        services: [
            "AC Repair",
            "AC Service",
            "Gas Refilling",
            "AC Installation"
        ]
    },

    {
        id: "provider-5",
        name: "Usman Home Paint",
        category: "Painter",
        location: "North Nazimabad",
        experience: "8 Years Experience",
        price: "From Rs. 2,000",
        rating: 4.8,
        image: "assets/images/home-paint.avif",

        about:
            "Experienced home painting professional offering quality interior and exterior painting services.",

        services: [
            "Interior Painting",
            "Exterior Painting",
            "Wall Painting",
            "Color Consultation"
        ]
    },

    {
        id: "provider-6",
        name: "Zara Beauty Services",
        category: "Beauty",
        location: "Gulshan-e-Iqbal",
        experience: "5 Years Experience",
        price: "From Rs. 1,500",
        rating: 4.9,
        image: "assets/images/beauty.avif",

        about:
            "Professional beauty service provider offering convenient beauty and personal care services.",

        services: [
            "Facial",
            "Hair Styling",
            "Makeup",
            "Manicure & Pedicure"
        ]
    }

];


//    GET PROVIDER ID


const params =
    new URLSearchParams(window.location.search);

const providerId =
    params.get("id");



//    FIND PROVIDER


const provider =
    providers.find(
        item => item.id === providerId
    );



//    ELEMENT


const providerDetails =
    document.getElementById(
        "providerDetails"
    );



//    PROVIDER NOT FOUND


if (!provider) {

    providerDetails.innerHTML = `

        <div class="text-center py-5">

            <i class="bi bi-exclamation-circle
                      display-3 text-danger"></i>

            <h2 class="mt-3">
                Provider Not Found
            </h2>

            <p class="text-muted">
                The provider you are looking for
                does not exist.
            </p>

            <a
                href="index.html"
                class="btn btn-primary">

                Back to Providers

            </a>

        </div>

    `;

} else {

  
    //    PROVIDER HTML
 

    providerDetails.innerHTML = `

        <div class="row g-5 align-items-center">

            <!-- IMAGE -->

            <div class="col-lg-5">

                <div class="details-image-wrapper">

                    <img
                        src="${provider.image}"
                        alt="${provider.name}"
                        class="details-image">

                </div>

            </div>


            <!-- DETAILS -->

            <div class="col-lg-7">

                <span class="provider-category">

                    ${provider.category}

                </span>


                <h1 class="display-5 fw-bold mt-3">

                    ${provider.name}

                </h1>


                <div
                    id="providerRating"
                    class="rating fs-5 mb-3">

                    <span class="spinner-border
                                 spinner-border-sm">
                    </span>

                    Loading rating...

                </div>


                <div class="row g-3 mb-4">

                    <div class="col-sm-6">

                        <div class="detail-info-box">

                            <i class="bi bi-geo-alt-fill"></i>

                            <div>

                                <small>
                                    Location
                                </small>

                                <strong>
                                    ${provider.location}
                                </strong>

                            </div>

                        </div>

                    </div>


                    <div class="col-sm-6">

                        <div class="detail-info-box">

                            <i class="bi bi-briefcase-fill"></i>

                            <div>

                                <small>
                                    Experience
                                </small>

                                <strong>
                                    ${provider.experience}
                                </strong>

                            </div>

                        </div>

                    </div>


                    <div class="col-sm-6">

                        <div class="detail-info-box">

                            <i class="bi bi-cash-stack"></i>

                            <div>

                                <small>
                                    Starting Price
                                </small>

                                <strong>
                                    ${provider.price}
                                </strong>

                            </div>

                        </div>

                    </div>


                    <div class="col-sm-6">

                        <div class="detail-info-box">

                            <i class="bi bi-patch-check-fill"></i>

                            <div>

                                <small>
                                    Status
                                </small>

                                <strong class="text-success">
                                    Available
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>


                <h4 class="fw-bold">
                    About Provider
                </h4>

                <p class="text-muted">

                    ${provider.about}

                </p>


                <h5 class="fw-bold mt-4">
                    Services Offered
                </h5>


                <div class="d-flex flex-wrap gap-2 mt-3">

                    ${provider.services.map(service => `

                        <span
                            class="badge text-bg-light
                                   border p-2">

                            <i
                                class="bi bi-check2-circle
                                       text-primary me-1">
                            </i>

                            ${service}

                        </span>

                    `).join("")}

                </div>


                <div class="mt-4">

                    <a
                        href="booking.html?provider=${provider.id}"
                        class="btn btn-primary btn-lg px-5">

                        <i
                            class="bi bi-calendar-check me-2">
                        </i>

                        Book Now

                    </a>

                </div>

            </div>

        </div>


   
            //  REVIEWS
     

        <div class="reviews-section mt-5 pt-5">

            <div class="row g-4">


                <!-- RATING SUMMARY -->

                <div class="col-lg-4">

                    <div class="rating-summary-card">

                        <h3 class="fw-bold">
                            Customer Reviews
                        </h3>

                        <div
                            id="ratingSummary"
                            class="mt-4">

                            <div class="spinner-border">
                            </div>

                        </div>

                    </div>

                </div>


                <!-- REVIEWS LIST -->

                <div class="col-lg-8">

                    <div
                        id="reviewsContainer">

                        <div class="text-center py-4">

                            <div
                                class="spinner-border">
                            </div>

                            <p class="text-muted mt-2">

                                Loading reviews...

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    `;


   
    //    LOAD REVIEWS


    loadReviews(provider.id);

}



//    LOAD REVIEWS


async function loadReviews(providerId) {

    const reviewsContainer =
        document.getElementById(
            "reviewsContainer"
        );

    const ratingSummary =
        document.getElementById(
            "ratingSummary"
        );

    const providerRating =
        document.getElementById(
            "providerRating"
        );


    try {

        const reviewsRef =
            collection(
                db,
                "reviews"
            );


        const reviewsQuery =
            query(
                reviewsRef,
                where(
                    "providerId",
                    "==",
                    providerId
                ),
                orderBy(
                    "createdAt",
                    "desc"
                )
            );


        const snapshot =
            await getDocs(
                reviewsQuery
            );


       
        //    NO REVIEWS
       

        if (snapshot.empty) {

            providerRating.innerHTML = `

                <i class="bi bi-star-fill"></i>

                ${provider.rating}

                <span class="text-muted fs-6">

                    / 5.0

                </span>

            `;


            ratingSummary.innerHTML = `

                <div class="display-4 fw-bold">

                    ${provider.rating}

                </div>

                <div class="rating-stars-display">

                    ${createStars(provider.rating)}

                </div>

                <p class="text-muted mt-2">

                    No customer reviews yet

                </p>

            `;


            reviewsContainer.innerHTML = `

                <div class="empty-reviews text-center">

                    <i
                        class="bi bi-chat-square-text
                               display-5">
                    </i>

                    <h5 class="fw-bold mt-3">

                        No Reviews Yet

                    </h5>

                    <p class="text-muted">

                        Be the first customer to
                        leave a review.

                    </p>

                </div>

            `;

            return;

        }


       
        //    CALCULATE RATING
     

        let totalRating = 0;


        const reviews = [];


        snapshot.forEach(reviewDoc => {

            const review =
                reviewDoc.data();

            reviews.push(review);

            totalRating +=
                Number(review.rating || 0);

        });


        const averageRating =
            totalRating / reviews.length;


        const roundedRating =
            averageRating.toFixed(1);


        //    MAIN RATING
      

        providerRating.innerHTML = `

            <span class="rating-number">

                ${roundedRating}

            </span>

            <span class="rating-stars-inline">

                ${createStars(averageRating)}

            </span>

            <span class="text-muted fs-6">

                (${reviews.length}
                ${reviews.length === 1
                    ? "review"
                    : "reviews"})

            </span>

        `;


        //    SUMMARY

        ratingSummary.innerHTML = `

            <div class="display-4 fw-bold">

                ${roundedRating}

            </div>

            <div class="rating-stars-display">

                ${createStars(averageRating)}

            </div>

            <p class="text-muted mt-2">

                Based on ${reviews.length}

                ${reviews.length === 1
                    ? "customer review"
                    : "customer reviews"}

            </p>

        `;


        //    REVIEWS HTML
      

        reviewsContainer.innerHTML = `

            <div class="reviews-list">

                ${reviews.map(review => `

                    <div class="review-card">

                        <div class="d-flex
                                    justify-content-between
                                    align-items-start
                                    gap-3">

                            <div>

                                <h6 class="fw-bold mb-1">

                                    ${review.customerEmail ||
                                    "Customer"}

                                </h6>

                                <div
                                    class="review-stars">

                                    ${createStars(
                                        Number(
                                            review.rating
                                        )
                                    )}

                                </div>

                            </div>

                            <small
                                class="text-muted">

                                ${formatReviewDate(
                                    review.createdAt
                                )}

                            </small>

                        </div>


                        <p class="mt-3 mb-0">

                            ${escapeHtml(
                                review.review ||
                                "No review text."
                            )}

                        </p>


                        <small
                            class="text-muted d-block mt-3">

                            <i
                                class="bi bi-patch-check-fill
                                       text-success me-1">
                            </i>

                            Verified Customer

                        </small>

                    </div>

                `).join("")}

            </div>

        `;


    } catch (error) {

        console.error(
            "REVIEWS ERROR:",
            error
        );


        providerRating.innerHTML = `

            <i class="bi bi-star-fill"></i>

            ${provider.rating}

            <span class="text-muted fs-6">
                / 5.0
            </span>

        `;


        ratingSummary.innerHTML = `

            <div class="display-4 fw-bold">

                ${provider.rating}

            </div>

            <div class="rating-stars-display">

                ${createStars(provider.rating)}

            </div>

            <p class="text-muted mt-2">

                Rating

            </p>

        `;


        reviewsContainer.innerHTML = `

            <div class="alert alert-warning">

                Unable to load customer reviews.

                Please try again later.

            </div>

        `;

    }

}



//    CREATE STARS


function createStars(rating) {

    const rounded =
        Math.round(rating);

    let stars = "";


    for (let i = 1; i <= 5; i++) {

        if (i <= rounded) {

            stars += `
                <i class="bi bi-star-fill"></i>
            `;

        } else {

            stars += `
                <i class="bi bi-star"></i>
            `;

        }

    }


    return stars;

}



//    FORMAT DATE


function formatReviewDate(timestamp) {

    if (!timestamp) {

        return "Recently";

    }


    try {

        const date =
            timestamp.toDate();


        return date.toLocaleDateString(
            "en-PK",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );

    } catch {

        return "Recently";

    }

}



//    ESCAPE HTML


function escapeHtml(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

