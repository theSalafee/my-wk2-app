const MILESTONES = [
  {
    title: '1. Clean the starter code',
    description:
      'Remove the counter example, add basic layout containers, and ensure Tailwind styles are wired up.',
  },
  {
    title: '2. Build the page structure',
    description:
      'Add the header, navigation, main content, and footer components. Focus on semantic HTML and layout first.',
  },
  {
    title: '3. Layer in custom styling',
    description:
      'Use a small CSS palette to personalize the design while keeping Tailwind utilities for spacing and responsiveness.',
  },
]

function LessonPlanSection() {
  return (
    <section id="lesson-plan" className="max-w-5xl mx-auto px-4 py-14 flex flex-col gap-8">
      <div className="section-heading">
        <h2>The lesson at a glance</h2>
        <p>
          Today we'll be building a responsive layout with Tailwind CSS. We'll focus on semantic
          HTML structure, utility-first styling, and responsive design principles. By the end of
          this lesson, you'll have a solid foundation for creating modern web layouts using Tailwind. We'll cover: Setting up our app, React, JSX, Components.
        </p>
      </div>
      <ol className="lesson-list grid gap-6 md:grid-cols-3">
        {MILESTONES.map((milestone) => (
          <li key={milestone.title} className="lesson-item">
            <h3>{milestone.title}</h3>
            <p>{milestone.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default LessonPlanSection
