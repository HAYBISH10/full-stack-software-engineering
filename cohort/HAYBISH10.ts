
// Define the CohortMember interface
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}


const member: CohortMember = {
    name: "Hassan Mohamed",
    location: "Wajir, Kenya",
    goals: [
        "Become a professional software engineer",
        "Develop full-stack web applications",
        "Improve my programming and problem-solving skills",
        "Build real-world software solutions"
    ],
    githubUrl: "https://github.com/HAYBISH10"
};


function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}. You can find me on GitHub at ${member.githubUrl ?? "not provided"}.`;
}


console.log(introduce(member));
