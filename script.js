window.addEventListener("DOMContentLoaded", () => {
    const workers = [
        {
            id: 0,
            name: "Emma Fischer",
            role: "UX Designer",
            photo: "https://i.pravatar.cc/150?img=32",
            email: "emma.fischer@example.com",
            phone: "+44 7312 482910",
            experiences: [
                {
                    start: "2021-03-01",
                    end: "2023-07-15",
                    position: "Senior UX Designer",
                    company: "PixelForge Studio",
                    description: "Led redesigns for e-commerce platforms, improved user flows, and conducted A/B testing."
                },
                {
                    start: "2019-01-10",
                    end: "2020-11-30",
                    position: "Junior UX/UI Designer",
                    company: "NovaTech Solutions",
                    description: "Created wireframes, assisted in prototyping, and collaborated with front-end developers."
                }
            ]
        },

        {
            id: 1,
            name: "Lucas Schneider",
            role: "Front-End Developer",
            photo: "https://i.pravatar.cc/150?img=11",
            email: "lucas.schneider@example.com",
            phone: "+49 1521 7784901",
            experiences: [
                {
                    start: "2020-06-01",
                    end: "2024-01-20",
                    position: "Front-End Developer",
                    company: "CloudShift Digital",
                    description: "Built responsive UIs using React, improved performance, and collaborated with UX designers."
                }
            ]
        },

        {
            id: 2,
            name: "Clara Moreau",
            role: "HR Assistant",
            photo: "https://i.pravatar.cc/150?img=47",
            email: "clara.moreau@example.com",
            phone: "+33 6 14 55 72 93",
            experiences: [
                {
                    start: "2022-02-10",
                    end: "2023-12-01",
                    position: "HR Assistant",
                    company: "Humanix Groupe",
                    description: "Handled recruitment, organized interviews, and maintained employee records."
                }
            ]
        },

        {
            id: 3,
            name: "Nikolai Jensen",
            role: "Backend Developer",
            photo: "https://i.pravatar.cc/150?img=22",
            email: "nikolai.jensen@example.com",
            phone: "+45 52 91 33 08",
            experiences: [
                {
                    start: "2021-01-01",
                    end: "2024-04-10",
                    position: "Backend Developer",
                    company: "ArcticSoft",
                    description: "Developed REST APIs, improved database performance, and integrated authentication systems."
                },
                {
                    start: "2018-05-12",
                    end: "2020-09-30",
                    position: "Junior Backend Engineer",
                    company: "NordByte",
                    description: "Worked on microservices, wrote unit tests, and assisted in server maintenance."
                }
            ]
        },

        {
            id: 4,
            name: "Elena Rossi",
            role: "Marketing Specialist",
            photo: "https://i.pravatar.cc/150?img=5",
            email: "elena.rossi@example.com",
            phone: "+39 345 27 19 600",
            experiences: [
                {
                    start: "2019-04-01",
                    end: "2022-12-15",
                    position: "Marketing Specialist",
                    company: "VividMedia",
                    description: "Managed social campaigns, ran analytics, and improved brand visibility across platforms."
                }
            ]
        }
    ];

    //this function loops over all the rooms and makes sure that it looks the way it's supposed to
    const roomCapacities = {
        'room_1': 6,
        'room_2': 3,
        'room_3': 2,
        'room_4': 2,
        'room_5': 2,
        'room_6': 1
    };

    function check(){
        const map = document.getElementById('map');
        const rooms = document.querySelectorAll('.room');
        rooms.forEach(room => {
            const max = roomCapacities[room.id] || 1;
            console.log(max)
            if(room.classList.contains('room') && room.children.length < max){
                room.insertAdjacentHTML('beforeend', 
                    `<button class="w-[50px] h-[50px] bg-blue-600 rounded-xl flex justify-center items-center hover:scale-120 cursor-pointer"><p class="text-3xl text-white pointer-events-none">+</p></button>`
                )
            }
            if(room.classList.contains('important') && room.children.length == 0){
                room.style.backgroundColor = 'rgba(238, 91, 91, 0.529)';
            }
        });
    }

    check();

    map.addEventListener('click', (event) => {
        if(event.target.classList.contains('add')){

        }
    })

    function createWorkerHTML(worker) {
        return `
        <div class="w-[90%] h-[85px] bg-white rounded-2xl shadow-[0_0_10px_gray] p-3 flex gap-3 items-start cursor-pointer un_worker" id="${worker.id}">
            <img src="${worker.photo}" alt="profile" class="w-[60px] rounded-[100%] object-cover pointer-events-none">
            <div class="flex flex-col justify-between pointer-events-none">
                <div>
                    <h2 class="text-lg font-semibold">${worker.name}</h2>
                    <p class="text-sm text-gray-500">${worker.role}</p>
                </div>
            </div>
        </div>
        `;
    }

    function createExpHTML(exp) {
        return `
                <li>
                    <h3><strong><span class="text-green-800 text-xl">From</span></strong> ${exp.start} <strong><span class="text-green-800 text-xl">To</span></strong> ${exp.end}</h3>
                    <h4><strong> <span class="text-green-800 text-xl">Company:</span></strong> ${exp.company}</h4> 
                    <h4><strong><span class="text-green-800 text-xl">Description:</span></strong> ${exp.description}</h4>
                </li>
            `;
    }

    //Inserting the Workers dynamically in the unassigned section
    let unassigned = document.getElementById('unassigned');
    const allWorkersHTML = workers.map(worker => createWorkerHTML(worker)).join('');
    unassigned.insertAdjacentHTML("beforeend", allWorkersHTML)

    let un_workers = document.querySelectorAll('.un_worker');
    const overlay = document.getElementById('overlay');
    const closeModalBtn = document.getElementById('closeModalBtn');

    //Display details on click
    unassigned.addEventListener('click', (event) => {
        let worker = workers.find(worker => worker.id == event.target.id);
        if (event.target.classList.contains('un_worker')) {
            overlay.classList.add('open');
            overlay.innerHTML = `
                <div class="modal bg-white w-[500px] h-full overflow-scroll rounded-2xl p-10 flex flex-col items-center gap-4" aria-labelledby="modalTitle" tabindex="-1">
                    <button class="absolute close top-10 right-10 scale-[200%]" id="closeModalBtn">&times;</button>
                    <img src= ${worker.photo} class="w-[110px] rounded-[100%] object-cover">
                    <h2 class="text-2xl" id="modalTitle">${worker.name}</h2>
                    <h3 class="text-gray-400">${worker.role}</h3>
                    <h3>Email: ${worker.email}</h3>
                    <h3>Phone: ${worker.phone}</h3>
                    <h3></h3>
                    <div class="flex flex-col w-full items-center gap-4" >
                        <h3 class="text-xl self-start">Experiences:</h3>
                        <ol class="list-decimal flex flex-col gap-3" id="experiences">

                        </ol>
                    </div>
                </div>
                `
        }

        let experiences = document.getElementById('experiences');
        let allExpHTML = worker.experiences.map((exp) => createExpHTML(exp)).join('');

        experiences.insertAdjacentHTML('afterend', allExpHTML)
        const closeBtn = document.getElementById("closeModalBtn");
        closeBtn.addEventListener('click', closeModal);

    });
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('open')) {
            closeModal();
        }
    });
    
    function closeModal() {
        overlay.classList.remove('open');
    }
})

