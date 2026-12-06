var users = [
    {
        fullName: "John Carter",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
        profession: "Frontend Developer",
        description: "Passionate frontend developer who loves creating beautiful and responsive websites.",
        tags: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
        fullName: "Emily Johnson",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500",
        profession: "UI/UX Designer",
        description: "Creative designer focused on building user-friendly and visually appealing digital experiences.",
        tags: ["Figma", "UI Design", "UX Research", "Prototyping"]
    },
    {
        fullName: "Michael Smith",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
        profession: "Backend Developer",
        description: "Backend engineer who enjoys building scalable applications and secure APIs.",
        tags: ["Java", "Spring Boot", "MySQL", "Node.js"]
    },
    {
        fullName: "Sophia Williams",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500",
        profession: "Data Analyst",
        description: "Data enthusiast who transforms complex datasets into meaningful business insights.",
        tags: ["Python", "SQL", "Power BI", "Excel"]
    },
    {
        fullName: "David Miller",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
        profession: "Full Stack Developer",
        description: "Full stack developer passionate about building complete web applications from frontend to backend.",
        tags: ["React", "Java", "MongoDB", "Express"]
    }
];
var sum = '';
users.forEach(function(elem){
sum = sum + `  <div class="card">
    <img src="${elem.image}" alt="">
    <h3>${elem.fullName}</h3>
    <h4>${elem.profession}</h4>
    <p>${elem.description}</p>
   </div>`
})
var main = document.querySelector('main');
main.innerHTML = sum;