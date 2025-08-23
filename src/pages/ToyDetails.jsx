import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { loadToys, saveToy } from "../store/toy.actions.js"
import { showErrorMsg, showSuccessMsg } from "../services/event-bus.service.js"

export function ToyDetails() {
    const { toyId } = useParams()
    const navigate = useNavigate()

    const toys = useSelector(state => state.toyModule.toys)
    const toy = toys.find(t => t._id === toyId)

    const [isEditing, setIsEditing] = useState(false)
    const [editedToy, setEditedToy] = useState(null)

    useEffect(() => {
        if (!toys.length) {
            loadToys().catch(() => showErrorMsg("Cannot load toys"))
        }
    }, [toys.length])

    useEffect(() => {
        if (toy) setEditedToy(toy)
    }, [toy])

    function handleChange({ target }) {
        const { name, value, type, checked } = target
        setEditedToy(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }

    async function onSave() {
        try {
            await saveToy(editedToy)
            setIsEditing(false)
            showSuccessMsg("Toy saved successfully")
        } catch {
            showErrorMsg("Cannot save toy")
        }
    }

    if (!toy) return <div>Loading toy details...</div>

    return (
        <section className="toy-details">
            <button onClick={() => navigate(-1)}>⬅ Back</button>
            {isEditing && editedToy ? (
                <div>
                    <h2>Edit Toy</h2>
                    <label>
                        Name:
                        <input
                            type="text"
                            name="name"
                            value={editedToy.name}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Price:
                        <input
                            type="number"
                            name="price"
                            value={editedToy.price}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        Type:
                        <input
                            type="text"
                            name="type"
                            value={editedToy.type}
                            onChange={handleChange}
                        />
                    </label>
                    <label>
                        In Stock:
                        <input
                            type="checkbox"
                            name="inStock"
                            checked={editedToy.inStock}
                            onChange={handleChange}
                        />
                    </label>
                    <button onClick={onSave}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>
                </div>
            ) : (
                <div>
                    <h2>{toy.name}</h2>
                    <p>Price: ${toy.price}</p>
                    <p>Type: {toy.type}</p>
                    <p>{toy.inStock ? "In Stock" : "Out of Stock"}</p>
                    {toy.imgUrl && <img src={toy.imgUrl} alt={toy.name} />}
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                </div>
            )}
        </section>
    )
}
