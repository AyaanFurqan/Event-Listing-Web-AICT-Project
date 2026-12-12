// Dummy Events
// const events = [
//     {
//         title: "Web Development Workshop",
//         category: "Workshop",
//         date: "2026-12-15T10:00:00",
//         location: "AICT Auditorium",
//         description: "Learn modern web development with HTML, CSS and JavaScript.",
//         image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
//     },

//     {
//         title: "Future Tech Conference",
//         category: "Conference",
//         date: "2026-12-18T11:00:00",
//         location: "Main Conference Hall",
//         description: "Explore innovative technologies and discover the future of technology.",
//         image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87"
//     },

//     {
//         title: "Annual Sports Competition",
//         category: "Sports",
//         date: "2026-12-22T09:00:00",
//         location: "University Ground",
//         description: "Join an exciting day of sports, teamwork and competition.",
//         image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211"
//     }
// ];


// Display Events
function displayEvents(events) {

    const container = document.getElementById("eventsContainer");

    container.innerHTML = events.map((event) => {

        return `
            <div class="overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100">

                <img 
                    src="${event.image}"
                    alt="${event.title}"
                    class="h-56 w-full object-cover"
                >

                <div class="p-6">

                    <span class="text-sm font-semibold text-purple-600">
                        ${event.category}
                    </span>

                    <h3 class="mt-3 text-xl font-bold text-gray-900">
                        ${event.title}
                    </h3>

                    <p class="mt-3 text-sm text-gray-600">
                        ${event.description}
                    </p>

                    <div class="mt-5 space-y-2 text-sm text-gray-500">

                        <p>📅 ${new Date(event.date).toLocaleString()}</p>

                        <p>📍 ${event.location}</p>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


// Fetch Events from MongoDB
async function getEvents() {

    try {

        const response = await fetch(
            "http://localhost:3000/api/events/showevents"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch events");
        }

        const events = await response.json();

        console.log("Fetched events:", events);

        displayEvents(events);

    } catch (error) {

        console.log("Error fetching events:", error);

    }

}


// Call Function
getEvents();
