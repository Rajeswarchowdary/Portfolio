// Skills Data
const skillimg = [{
        img: "HTML5.png",
        text: "HTML"
    },
    {
        img: "CSS.png",
        text: "CSS"
    },
    {
        img: "JavaScript.png",
        text: "JavaScript"
    },
    {
        img: "Linux.png",
        text: "Linux"
    },
    {
        img: "sql.png",
        text: "SQL"
    },
    {
        img: "MYSQL.png",
        text: "MYSQL"
    },
    {
        img: "Canva.png",
        text: "Canva"
    },
    {
        img: "Figma.png",
        text: "Figma"
    },
    {
        img: "Capcut.png",
        text: "Capcut"
    },

];

const skilldiv = document.getElementById('skilldiv');

skillimg.forEach(data => {
    const box = document.createElement('div');
    box.innerHTML = `
        <img src='${data.img}' alt='${data.text}'>
        <h1>${data.text}</h1>
    `;
    skilldiv.appendChild(box);
});


// Projects Data


const projectimg = [{
        img: "https://fiverr-res.cloudinary.com/t_main1,q_auto,f_auto/gigs/426431526/original/2c2fd4517f9c7dabf13e80abee451870215c6c5b.png",
        title: "Web Projects Showcase",
        link: "web-projects.html"
    },
    {
        img: "https://media.istockphoto.com/id/1412538167/vector/editing-videos-on-phone.jpg?s=612x612&w=0&k=20&c=gxhArPSlEiKy3KgstXIb5aHuzQ1IBtVy36gZoYqEJ-A=",
        title: "Video Editing",
        link: "video-editing.html"
    },
    {
        img: "https://echopx.com/wp-content/uploads/2022/06/ui-ux-design.jpg",
        title: "UI/UX Design",
        link: "uiux-design.html"
    }
];

const projectcont = document.getElementById("projectcont");

projectimg.forEach(el => {
    const container = document.createElement('div');
    container.classList.add('project-card');
    container.innerHTML = `
        <img src='${el.img}' alt='${el.title}'>
        <h3>${el.title}</h3>`;
    const button = document.createElement('button');
    button.textContent = "View Project";
    button.addEventListener('click', () => {
        window.location.href = el.link;
    });

    container.appendChild(button);

    projectcont.appendChild(container);
});


// const projectimg = [{
//         img: "https://fiverr-res.cloudinary.com/t_main1,q_auto,f_auto/gigs/426431526/original/2c2fd4517f9c7dabf13e80abee451870215c6c5b.png",
//         title: "Web Projects Showcase"
//     },
//     {
//         img: "https://media.istockphoto.com/id/1412538167/vector/editing-videos-on-phone.jpg?s=612x612&w=0&k=20&c=gxhArPSlEiKy3KgstXIb5aHuzQ1IBtVy36gZoYqEJ-A=",
//         title: "Video Editing"
//     },
//     {
//         img: "https://echopx.com/wp-content/uploads/2022/06/ui-ux-design.jpg",
//         title: "UI/UX Design"
//     }
// ];

// const projectcont = document.querySelector(".projectcont");

// projectimg.forEach(el => {
//     const container = document.createElement('div');
//     container.innerHTML = `
//         <img src='${el.img}' alt='${el.title}'>
//         <h1>${el.title}</h1>
//     `;
//     const button = document.createElement('button')
//     projectcont.appendChild(container);
// });




const exploreBtn = document.getElementById("exploreBtn");
const backBtn = document.getElementById("backBtn");
const homeLink = document.querySelector('a[href="#main"]');
const mainSection = document.getElementById("main");
const hiddenSections = document.getElementById("hiddenSections");


exploreBtn.addEventListener("click", () => {
    mainSection.style.display = "none";
    hiddenSections.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
});


backBtn.addEventListener("click", () => {
    hiddenSections.style.display = "none";
    mainSection.style.display = "flex";
    window.scrollTo({ top: 0, behavior: "smooth" });
});


homeLink.addEventListener("click", () => {
    hiddenSections.style.display = "none";
    mainSection.style.display = "flex";
});

const projectLink = document.querySelector('a[href="#projects"]');

projectLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "project.html";
});


const nameInput = document.getElementById('name');
nameInput.addEventListener('input', () => {
    nameInput.value = nameInput.value.replace(/[^A-Za-z\s]/g, '');
});