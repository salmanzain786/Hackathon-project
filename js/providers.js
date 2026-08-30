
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
         image: "assets/images/home-paint.avif"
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



//    DISPLAY PROVIDERS


const providersContainer =
    document.getElementById("providersContainer");

const noResults =
    document.getElementById("noResults");


function displayProviders(list) {

    providersContainer.innerHTML = "";


    if (list.length === 0) {

        noResults.classList.remove("d-none");

        return;

    }


    noResults.classList.add("d-none");


    list.forEach(provider => {

        const card = document.createElement("div");

        card.className = "col-md-6 col-lg-4";


        card.innerHTML = `

            <div class="provider-card">

                <img
                    src="${provider.image}"
                    alt="${provider.name}"
                    class="provider-image"
                >

                <div class="provider-content">

                    <span class="provider-category">
                        ${provider.category}
                    </span>

                    <h3 class="provider-name">
                        ${provider.name}
                    </h3>

                    <div class="provider-info">
                        <i class="bi bi-geo-alt-fill"></i>
                        ${provider.location}
                    </div>

                    <div class="provider-info">
                        <i class="bi bi-briefcase-fill"></i>
                        ${provider.experience}
                    </div>

                    <div class="d-flex justify-content-between
                                align-items-center mt-3 mb-3">

                        <span class="rating">
                            <i class="bi bi-star-fill"></i>
                            ${provider.rating}
                        </span>

                        <span class="price">
                            ${provider.price}
                        </span>

                    </div>

                    <a
                        href="provider-details.html?id=${provider.id}"
                        class="btn btn-primary w-100">

                        View Details

                        <i class="bi bi-arrow-right ms-2"></i>

                    </a>

                </div>

            </div>

        `;


        providersContainer.appendChild(card);

    });

}



//    SEARCH + FILTER


const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");


function filterProviders() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const categoryValue =
        categoryFilter.value;


    const filtered =
        providers.filter(provider => {

            const matchesSearch =
                provider.name.toLowerCase().includes(searchValue) ||
                provider.category.toLowerCase().includes(searchValue) ||
                provider.location.toLowerCase().includes(searchValue);


            const matchesCategory =
                categoryValue === "all" ||
                provider.category === categoryValue;


            return matchesSearch && matchesCategory;

        });


    displayProviders(filtered);

}


searchInput.addEventListener(
    "input",
    filterProviders
);


categoryFilter.addEventListener(
    "change",
    filterProviders
);



//    INITIAL LOAD


displayProviders(providers);

