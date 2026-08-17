// let student = [
//     { id:1, name:"Morsalin", age:30},
//     { id:2, name:"Jihad", age:22},
//     { id:3, name:"Sojib", age:40}
// ] 
// console.log(student[0].name)
// student.map((i) => console.log(i.name))


// let student = [
//     { id:1, name:"Morsalin", age:30},
//     { id:2, name:"Jihad", age:22},
//     { id:3, name:"Sojib", age:40}
// ] 
// for (let i=0; i<student.length; i++) {
//     console.log(student[i].name)
// }


// let a = [10,40,50]
// let total = 0

// a.map((item,index)=>
// total = total + item,
// ) 
// console.log(total)



// const data = [{
//         id: 1,
//         title: "How to Learn Web Development from Scratch in 2026",
//         des: "Learn the complete roadmap to becoming a web developer. Discover HTML, CSS, JavaScript, React, Node.js, and the best resources to build real-world projects and launch your coding career.",
//         img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUOELkiYUITmi3M0OhN5rwf5NXdlpqFtvJguVbOJmkCg&s=10'
//     },
//     {
//         id: 2,
//         title: "Python Programming for Beginners: A Step-by-Step Guide",
//         des: "Start learning Python with easy-to-follow lessons, practical examples, and hands-on projects. This guide covers variables, loops, functions, object-oriented programming, and more to help.",
//         img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUOELkiYUITmi3M0OhN5rwf5NXdlpqFtvJguVbOJmkCg&s=10'
//     },
//     {
//         id: 3,
//         title: "How to Learn Web Development from Scratch in 2026",
//         des: "Learn the complete roadmap to becoming a web developer. Discover HTML, CSS, JavaScript, React, Node.js, and the best resources to build real-world projects and launch your coding career.",
//         img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUOELkiYUITmi3M0OhN5rwf5NXdlpqFtvJguVbOJmkCg&s=10'
//     },

// ]

// let getData = document.getElementById('blog-content');

// getData.innerHTML = data.map(item => {
//     return (
//         `<div class="col-12 col-sm-6 col-lg-4">
//             <div class="card mt-3 shadow">
//                 <img class="card-img-top"
//                     src="${item.img}"
//                     alt="Card image cap">
//                 <div class="card-body">
//                     <h5 class="card-title">${item.title}</h5>
//                     <p class="card-text">${item.des}</p>
//                     <button class="btn btn-primary">See more</button>
//                 </div>
//             </div>
//         </div>`
//     )
// }).join("");

const data = [{
        id: 1,
        title: "How to Learn Web Development from Scratch in 2026",
        des: "Learn the complete roadmap to becoming a web developer. Discover HTML, CSS, JavaScript, React, Node.js, and the best resources to build real-world projects and launch your coding career.",
        img: 'https://www.youtube.com/embed/_r5E6tbqJek?si=Z80Gf12SwlKVysUP'
    },
    {
        id: 2,
        title: "Python Programming for Beginners: A Step-by-Step Guide",
        des: "Start learning Python with easy-to-follow lessons, practical examples, and hands-on projects. This guide covers variables, loops, functions, object-oriented programming, and more to help.",
        img: 'https://www.youtube.com/embed/El484PgSHEk?si=NR0qaMB0KRKKO8tq'
    },
    {
        id: 3,
        title: "How to Learn Web Development from Scratch in 2026",
        des: "Learn the complete roadmap to becoming a web developer. Discover HTML, CSS, JavaScript, React, Node.js, and the best resources to build real-world projects and launch your coding career.",
        img: 'https://www.youtube.com/embed/1cMBIzc78XU?si=arD9f4qKpsrZRfDa'
    },

]

let getData = document.getElementById('blog-content');

getData.innerHTML = data.map(item => {
    return (
        `<div class="col-12 col-sm-6 col-lg-4">
            <div class="card mt-3 shadow">
                <iframe width="560" height="315"  class="card-img-top"
                    src="${item.img}"
                    alt="Card image cap">
                     </iframe>
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">${item.des}</p>
                    <button class="btn btn-primary">See more</button>
                </div>
            </div>
        </div>`
    )
}).join("");