import { notFound } from "next/navigation"

// All tasks from both timeLimitTasks and newTasks
const allTasks = [
  // Time Limit Tasks
  {
    id: 1,
    title: "Creating Awesome Mobile Apps",
    description: "Detailed info about Creating Awesome Mobile Apps.",
    category: "UI/UX Design",
    progress: 30,
    timeLeft: "1 Hour",
  image: "/images/mobile-app-preview.png",
    teamMembers: [
      { name: "John", avatar: "/images/profiles/photo-1-17.png" },
      { name: "Jane", avatar: "/images/profiles/photo-1-18.png" },
      { name: "Bob", avatar: "/images/profiles/photo-1-19.png" },
      { name: "Alice", avatar: "/images/profiles/photo-1-20.png" },
    ],
  },
  {
    id: 2,
    title: "Creating Fresh Website",
    description: "Detailed info about Creating Fresh Website.",
    category: "Web Design",
    progress: 85,
    timeLeft: "2 Hour",
    image: "/images/profiles/photo-11.png",
    teamMembers: [
      { name: "Mike", avatar: "/images/profiles/photo-12.png" },
      { name: "Sarah", avatar: "/images/profiles/photo-2-16.png" },
      { name: "Tom", avatar: "/images/profiles/photo-2-17.png" },
      { name: "Lisa", avatar: "/images/profiles/photo-2-18.png" },
    ],
  },
  {
    id: 3,
    title: "Creating Color Palettes",
    description: "Detailed info about Creating Color Palettes.",
    category: "UI Design",
    progress: 100,
    timeLeft: "1 Hour",
    image: "/images/profiles/photo-3.png",
    teamMembers: [
      { name: "David", avatar: "/images/profiles/photo-9.png" },
      { name: "Emma", avatar: "/images/profiles/y.png" },
      { name: "Chris", avatar: "/images/profiles/dd.png" },
      { name: "Anna", avatar: "/images/profiles/photo-1-16.png" },
    ],
  },
  {
    id: 4,
    title: "Awesome Mobile Apps",
    description: "Detailed info about Awesome Mobile Apps.",
    category: "Mobile Design",
    progress: 45,
    timeLeft: "3 Hour",
    image: "/images/dashboard-hero.png",
    teamMembers: [
      { name: "Peter", avatar: "/images/profiles/photo-1-17.png" },
      { name: "Kate", avatar: "/images/profiles/photo-1-18.png" },
      { name: "Mark", avatar: "/images/profiles/photo-1-19.png" },
      { name: "Sophie", avatar: "/images/profiles/photo-1-20.png" },
    ],
  },
  // New Tasks
  {
    id: 5,
    title: "Creating Mobile App Design",
    description: "Detailed info about Creating Mobile App Design.",
    category: "UI/UX Design",
    progress: 75,
    timeLeft: "3 Days Left",
    image: "/images/profiles/photo-11.png",
    teamMembers: [
      { name: "Alex", avatar: "/images/profiles/photo-12.png" },
      { name: "Maya", avatar: "/images/profiles/photo-2-16.png" },
      { name: "Ryan", avatar: "/images/profiles/photo-2-17.png" },
      { name: "Zoe", avatar: "/images/profiles/photo-2-18.png" },
    ],
  },
  {
    id: 6,
    title: "Creating Perfect Website",
    description: "Detailed info about Creating Perfect Website.",
    category: "Web Developer",
    progress: 85,
    timeLeft: "4 Days Left",
    image: "/images/profiles/photo-3.png",
    teamMembers: [
      { name: "Jake", avatar: "/images/profiles/photo-9.png" },
      { name: "Lily", avatar: "/images/profiles/y.png" },
      { name: "Sam", avatar: "/images/profiles/dd.png" },
      { name: "Nina", avatar: "/images/profiles/photo-1-16.png" },
    ],
  },
  {
    id: 7,
    title: "Mobile App Design",
    description: "Detailed info about Mobile App Design.",
    category: "UI/UX Design",
    progress: 65,
    timeLeft: "3 Days Left",
    image: "/images/profiles/photo-1-16.png",
    teamMembers: [
      { name: "Leo", avatar: "/images/profiles/photo-1-17.png" },
      { name: "Mia", avatar: "/images/profiles/photo-1-18.png" },
      { name: "Ben", avatar: "/images/profiles/photo-1-19.png" },
      { name: "Eva", avatar: "/images/profiles/photo-1-20.png" },
    ],
  },
  {
    id: 8,
    title: "Creating Mobile App Design",
    description: "Detailed info about Creating Mobile App Design.",
    category: "UI/UX Design",
    progress: 90,
    timeLeft: "10 Days Left",
    image: "/images/profiles/photo-11.png",
    teamMembers: [
      { name: "Max", avatar: "/images/profiles/photo-12.png" },
      { name: "Ava", avatar: "/images/profiles/photo-2-16.png" },
      { name: "Ian", avatar: "/images/profiles/photo-2-17.png" },
      { name: "Zara", avatar: "/images/profiles/photo-2-18.png" },
    ],
  },
]

export default function TaskDetailsPage({ params }: { params: { id: string } }) {
  const task = allTasks.find((t) => t.id === Number(params.id))
  if (!task) return notFound()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
        <img src={task.image} alt={task.title} className="w-full h-48 object-cover rounded" />
        <h1 className="text-2xl font-bold mt-4 mb-2">{task.title}</h1>
        <p className="text-gray-600 mb-2">{task.category}</p>
        <p className="mb-4">{task.description}</p>
        <div className="flex items-center gap-4 mb-4">
          <span className="font-medium text-blue-600">Progress: {task.progress}%</span>
          <span className="text-gray-600">Time Left: {task.timeLeft}</span>
        </div>
        <div className="flex -space-x-2">
          {task.teamMembers.map((member, idx) => (
            <img
              key={idx}
              src={member.avatar}
              alt={member.name}
              className="w-8 h-8 rounded-full border-2 border-white"
              title={member.name}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
