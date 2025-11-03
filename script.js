let users = [
    {
        pfp: "https://images.unsplash.com/photo-1628563694622-5a76957fd09c?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zdGFncmFtJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D",
        image: "https://i.pinimg.com/736x/2e/4d/51/2e4d51788b6f90ee54d4eafffd6018cb.jpg",
        badge: 14,
        location: "Tokyo, Japan",
        name: "George",
        hobby: ["Photography", "Traveling", "Cooking"],
        bio: "Passionate traveler exploring cultures and cuisines.",
        age: 28,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1627999708572-61ef4a097622?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjR8fHByb2ZpbGV8ZW58MHwyfDB8fHww",
        image: "https://i.pinimg.com/736x/e0/6b/e7/e06be775514731144b6ed6744668f3c6.jpg",
        badge: 7,
        location: "Mumbai, India",
        name: "Ranbir",
        hobby: ["Reading", "Cycling", "Gardening"],
        bio: "Lover of books and scenic bike trails.",
        age: 34,
        isFriend: null
    },
    {
        pfp: "https://media.istockphoto.com/id/2149636751/photo/portrait-of-her-she-nice-well-dressed-attractive-lovely-luxury-pretty-cheerful-girl-isolated.webp?a=1&b=1&s=612x612&w=0&k=20&c=3ajjZiP6hVzsKfXJWHKiYya9990FJekJSrfEdNhIQEI=",
        image: "https://i.pinimg.com/736x/e9/17/65/e91765744f63739a929ea1eb40458d51.jpg",
        badge: 19,
        location: "New York, USA",
        name: "Sophia",
        hobby: ["Dancing", "Cooking", "Blogging"],
        bio: "Food blogger with a love for dance.",
        age: 26,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1610276198568-eb6d0ff53e48?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8ZmFzaGlvbiUyMG1vZGVsfGVufDB8MnwwfHx8MA%3D%3D",
        image: "https://i.pinimg.com/736x/f0/a9/46/f0a94647c3d3dd4bf293c2233e185167.jpg",
        badge: 3,
        location: "Berlin, Germany",
        name: "Noah",
        hobby: ["Hiking", "Photography", "Music"],
        bio: "Explorer of mountains and melodies.",
        age: 31,
        isFriend: null
    },
    {
        pfp: "https://media.istockphoto.com/id/2152439466/photo/natural-hair-care-portrait-of-young-woman-in-exotic-tropical-foliage.webp?a=1&b=1&s=612x612&w=0&k=20&c=7dBHad_5xYfgueHV4PY8QIXFr7WFSdExWPQfTrtaHXM=",
        image: "https://i.pinimg.com/736x/bd/68/11/bd681155d2bd24325d2746b9c9ba690d.jpg",
        badge: 17,
        location: "Sydney, Australia",
        name: "Emma",
        hobby: ["Surfing", "Yoga", "Drawing"],
        bio: "Beach lover and art enthusiast.",
        age: 29,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1620274549078-11bf5291cb9a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGZhc2hpb24lMjBtb2RlbHxlbnwwfDJ8MHx8fDA%3D",
        image: "https://i.pinimg.com/736x/5e/43/0d/5e430dec08a08142343d5a5a5d74f490.jpg",
        badge: 8,
        location: "Rome, Italy",
        name: "Rossi",
        hobby: ["Cooking", "Traveling", "History"],
        bio: "History buff with a taste for Italian cuisine.",
        age: 32,
        isFriend: null
    },
    {
        pfp: "https://plus.unsplash.com/premium_photo-1668127296397-7462496b21cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEzfHxmYXNoaW9uJTIwbW9kZWx8ZW58MHwyfDB8fHww",
        image: "https://i.pinimg.com/1200x/d6/45/ba/d645ba8bd7e527c70b640239273b6bf3.jpg",
        badge: 5,
        location: "Barcelona, Spain",
        name: "Lara",
        hobby: ["Football", "Painting", "Cooking"],
        bio: "Sports enthusiast and creative soul.",
        age: 24,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1618836827321-db17a0607dfa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE1fHxmYXNoaW9uJTIwbW9kZWx8ZW58MHwyfDB8fHww",
        image: "https://i.pinimg.com/1200x/ac/70/be/ac70be01d80cf5aa87ec7b082581722e.jpg",
        badge: 20,
        location: "Amsterdam, Netherlands",
        name: "Olivia",
        hobby: ["Cycling", "Photography", "Baking"],
        bio: "Capturing the beauty of daily life.",
        age: 27,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1600206953976-98315cf21e14?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjA2fHxmYXNoaW9uJTIwbW9kZWx8ZW58MHwyfDB8fHww",
        image: "https://i.pinimg.com/736x/a5/7e/b8/a57eb8ad6475c073516a61a5be253b96.jpg",
        badge: 12,
        location: "Toronto, Canada",
        name: "Ethan",
        hobby: ["Skiing", "Gaming", "Cooking"],
        bio: "Adventurer and tech lover.",
        age: 33,
        isFriend: null
    },
    {
        pfp: "https://images.unsplash.com/photo-1575076169941-cf4c390ae240?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjQyfHxmYXNoaW9uJTIwbW9kZWx8ZW58MHwyfDB8fHww",
        image: "https://i.pinimg.com/736x/a7/9a/c9/a79ac980389dfdeb96fec635a04d64df.jpg",
        badge: 9,
        location: "Cape Town, South Africa",
        name: "Isabella",
        hobby: ["Hiking", "Reading", "Traveling"],
        bio: "Nature lover with a passion for literature.",
        age: 30,
        isFriend: null
    }
];
function get(elem) {
    return document.querySelector(elem)
}
let curr = 0;
let isAnimating = false;
(function setInitial() {
    get("#container #main").style.backgroundImage = `url(${users[curr].image})`;
    get("#container #previous").style.backgroundImage = `url(${users[curr + 1].image})`;
    get("#img-container img").src = users[curr].pfp;
    get("#chat-icon p").textContent = users[curr].badge;
    get("#place p").textContent = users[curr].location;
    get("#name").innerHTML = `<h1>${users[curr].name}<span> ${users[curr].age}</span></h1>`;
    get("#bio #bio-txt").textContent = users[curr].bio;
    get("#hobby #hobby1").textContent = users[curr].hobby[0];
    get("#hobby #hobby2").textContent = users[curr].hobby[1];
    curr += 2;
})();

function changeUser() {
    if (!isAnimating) {
        isAnimating = true;
        let tl = gsap.timeline({
            onComplete: function () {
                isAnimating = false;
                let main = document.querySelector("#main");
                let previous = document.querySelector("#previous");
                gsap.set(main, {
                    scale: 1,
                    opacity: 1
                })
                if (curr === users.length) curr = 0;
                get("#container #main").style.backgroundImage = `url(${users[curr].image})`;
                curr++;
                main.removeAttribute("id");
                main.setAttribute("id", "previous");
                previous.removeAttribute("id");
                previous.setAttribute("id", "main");
            }
        });

        tl.to("#main", {
            opacity: 0,
            ease: "circ.in",
            scale: 1.1,
            duration: 0.9
        }, "a");

        tl.from("#previous", {
            opacity: 0,
            ease: "circ.out",
            scale: 0.9,
            duration: 1.1
        }, "a");
    }
};
function updateInfo(){
    get("#img-container img").src = users[curr - 1].pfp;
    get("#chat-icon p").textContent = users[curr - 1].badge;
    get("#place p").textContent = users[curr - 1].location;
    get("#name").innerHTML = `<h1>${users[curr - 1].name}<span> ${users[curr-1].age}</span></h1>`;
    get("#bio #bio-txt").textContent = users[curr - 1].bio;
    get("#hobby #hobby1").textContent = users[curr - 1].hobby[0];
    get("#hobby #hobby2").textContent = users[curr - 1].hobby[1];
}
function infoAppear(){
    gsap.from(".animation",{
        y:"100%",
        opacity:0,
        ease: "power1.inOut",
        duration:1,
        stagger:0.06
    })
}

let deny = document.querySelector("#btn1");
let allow = document.querySelector("#btn2");

deny.addEventListener("click", function () {
    changeUser();
    updateInfo();
    infoAppear();
});

allow.addEventListener("click", function () {
    changeUser();
    updateInfo();
    infoAppear();
});