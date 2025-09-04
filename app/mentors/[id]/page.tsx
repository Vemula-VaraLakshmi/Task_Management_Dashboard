import { notFound } from "next/navigation"

const mentors = [
  {
    id: 1,
    name: "Jessica Jane",
    role: "Web Developer",
    avatar: "/images/dashboard-hero.png",
    tasks: 40,
    rating: 4.7,
    reviews: 750,
    bio: "Expert in web development and modern frameworks.",
  },
  {
    id: 2,
    name: "Abraham Lincoln",
    role: "3D Design",
    avatar: "/images/dashboard-hero.png",
    tasks: 32,
    rating: 4.9,
    reviews: 510,
    bio: "Specialist in 3D modeling and design.",
  },
  {
    id: 3,
    name: "Curious George",
    role: "UI/UX Design",
    avatar: "/images/dashboard-hero.png",
    tasks: 40,
    rating: 4.7,
    reviews: 600,
    bio: "UI/UX designer with a passion for user-centered design.",
  },
]

export default function MentorDetailsPage({ params }: { params: { id: string } }) {
  const mentor = mentors.find((m) => m.id === Number(params.id))
  if (!mentor) return notFound()

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-6">
        <img src={mentor.avatar} alt={mentor.name} className="w-24 h-24 object-cover rounded-full mx-auto" />
        <h1 className="text-2xl font-bold mt-4 mb-2 text-center">{mentor.name}</h1>
        <p className="text-gray-600 mb-2 text-center">{mentor.role}</p>
        <p className="mb-4 text-center">{mentor.bio}</p>
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="font-medium text-blue-600">Tasks: {mentor.tasks}</span>
          <span className="text-gray-600">Rating: {mentor.rating} ({mentor.reviews} reviews)</span>
        </div>
      </div>
    </div>
  )
}
