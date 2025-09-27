import RESOURCE_ITEMS from "../data/RESOURCE_ITEMS"

function ResourceList() {
    return (
        <section id="resources" className="bg-panel-alt">
            <div className="max-w-5xl mx-auto px-4 py-14 flex flex-col gap-6">
                <div className="section-heading">
                    <h2>Supporting resources</h2>
                    <p>
                        I'm providing these resources to help you deepen your understanding of the concepts covered in this lesson.
                    </p>
                </div>
                <ul className="resource-list grid gap-6 md:grid-cols-3">
                    {RESOURCE_ITEMS.map((item) => (
                        <li key={item.title} className="resource-card">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <a className="resource-link" href={item.href} target="_blank" rel="noreferrer">
                                Visit resource
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default ResourceList