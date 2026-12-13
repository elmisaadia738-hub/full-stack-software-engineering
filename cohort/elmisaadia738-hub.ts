export interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Saadia",
  location: "Kenya",
  goals: [
    "learn TypeScript",
    "build full-stack applications",
    "collaborate through Git and GitHub"
  ],
  githubUrl: "https://github.com/elmisaadia738-hub"
};

function introduce(member: CohortMember): string {
  const goals = member.goals.join(", ").replace(/, ([^,]*)$/, ", and $1");
  return "Hi, I'm " + member.name + " from " + member.location + ", and my goals are to " + goals + ".";
}

console.log(introduce(member));
