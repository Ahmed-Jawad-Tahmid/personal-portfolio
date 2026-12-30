import { ArrowRight, ExternalLink, Dumbbell, Receipt, Database } from "lucide-react";

const projects = [
  {
    id: 101,
    title: "Smart Gym Scheduling Platform",
    description:
      "A gym scheduling platform with live busyness updates and AI-powered visit recommendations. Includes a staff dashboard for real-time equipment management, announcements, and usage reporting",
    icon: Dumbbell,
    gradient: "from-primary/30 via-violet-500/20 to-blue-500/30",
    tags: ["React", "TypeScript", "Node.js", "Express", "AWS DynamoDB", "Gemini API"],
    demoUrl: "https://github.com/Ahmed-Jawad-Tahmid/smart-gym-platform",
  },
  {
    id: 102,
    title: "Automated Invoice & Receipt Processing",
    description:
      "A serverless AWS app that extracts invoice data with Textract, served through a REST API. All infrastructure provisioned with Terraform across dev and prod, with CloudWatch monitoring and DLQs reaching a 99.5% success rate",
    icon: Receipt,
    gradient: "from-orange-500/30 via-amber-500/20 to-yellow-500/30",
    tags: ["AWS Lambda", "S3", "Textract", "Terraform", "CloudWatch"],
    demoUrl: "https://github.com/Ahmed-Jawad-Tahmid/Automated-Invoice-and-Receipt-Processing-System",
  },
  {
    id: 103,
    title: "Cloud Workload Prediction – ELT Pipeline",
    description:
      "Co-built an ELT pipeline in a team of 4, turning 247M rows of Alibaba cluster data into ML forecasting features. Structured an S3 data lakehouse into raw, curated, and feature layers, cutting data scanned per query by 22x",
    icon: Database,
    gradient: "from-emerald-500/30 via-teal-500/20 to-cyan-500/30",
    tags: ["AWS S3", "Athena", "Glue", "SQL", "Parquet"],
    demoUrl: "https://github.com/SagesseAriyanto/SENG-550-Final-Project/tree/main/Group_9_SENG550_CloudWorkloadPrediction_Demo",
  },
  {
    id: 1,
    title: "VistaShare – Location Sharing App",
    description: "A platform for explorers to share locations and explore city guides. Designed with travelers in mind using MERN stack",
    image: "/projects/project1.jpeg",
    tags: ["React", "MySQL", "Node.js", "Leaflet.js", "Express.js"],
    demoUrl: "https://github.com/Ahmed-Jawad-Tahmid/VistaShare",
  },
  {
    id: 2,
    title: "Apollo – Wildlife Tracker",
    description:
      "A GPS-powered wildlife conservation app that lets users 'adopt' real animals. Includes live tracking, AI-generated summaries and a donation model to boost wildlife conservation",
    image: "/projects/project2.jpeg",
    tags: ["MongoDB", "Angular", "Node.js", "YOLOv8", "Google Maps API"],
    demoUrl: "https://github.com/arjitchitkara/CALGARYHACKS",
  },
  {
    id: 3,
    title: "Offline Group Chat",
    description:
      "A WebSocket-based real-time chat app that works without internet",
    image: "/projects/project3.jpeg",
    tags: ["WebSocket", "Offline", "HTML", "CSS", "Javascript"],
    demoUrl: "https://github.com/Ahmed-Jawad-Tahmid/Offline-Group-Chat",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="h-48 overflow-hidden">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div
                    className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-110`}
                  >
                    <project.icon className="h-16 w-16 text-foreground/70" />
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Ahmed-Jawad-Tahmid"
          >
            My Github <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};