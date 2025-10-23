const images = [{
        img: "https://via.placeholder.com/150",
        title: "Web Design Project"
    },
    {
        img: "https://via.placeholder.com/150/0000FF/FFFFFF",
        title: "Portfolio Website"
    },
    {
        img: "https://via.placeholder.com/150/FF0000/FFFFFF",
        title: "E-commerce UI"
    },
    {
        img: "https://via.placeholder.com/150/00FF00/000000",
        title: "Landing Page Design"
    },
    {
        img: "https://via.placeholder.com/150/FFA500/000000",
        title: "Dashboard Layout"
    }
];


const container = document.getElementById("cointainer")

images.map(el => {
    const box = document.createElement('div')
    box.innerHTML = `<img src = '${el.img}'> 
    <h1> ${ el.title } </h1> `;
    container.appendChild(box)

})
container.style.display = "grid"
container.style.gridTemplateRows = "auto auto auto"