import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { saveToy, loadToys } from '../store/toy.actions.js'
import { showErrorMsg, showSuccessMsg } from "../services/event-bus.service.js"

export function ToyEdit() {
    const { toyId } = useParams()
    const navigate = useNavigate()

    const [toy, setToy] = useState(null)
    const toys = useSelector(state => state.toyModule.toys)

    useEffect(() => {
        if (!toys.length) {
            loadToys().catch(() => showErrorMsg("Cannot load toys"))
        }
    }, [toys.length])

    useEffect(() => {
        if (toyId && toys.length) {
            const toyToEdit = toys.find(t => t._id === toyId)
            if (toyToEdit) setToy(toyToEdit)
        } else if (!toyId) {
            setToy({
                name: "",
                price: 0,
                type: "",
                inStock: true,
                imgUrl: ""
            })
        }
    }, [toys, toyId])

    function handleChange({ target }) {
        const { name, value, type, checked } = target
        setToy(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : type === "number" ? +value : value
        }))
    }

    function onSave(ev) {
        ev.preventDefault()
        saveToy(toy)
            .then(savedToy => {
                showSuccessMsg(`Toy ${toyId ? "updated" : "added"} successfully`)
                navigate("/toy")
            })
            .catch(() => showErrorMsg("Cannot save toy"))
    }

    if (!toy) return <div>Loading...</div>

    return (
        <section className="toy-edit">
            <h2>{toyId ? "Edit Toy" : "Add New Toy"}</h2>
            <form onSubmit={onSave}>
                <input
                    type="text"
                    name="name"
                    value={toy.name}
                    placeholder="Name"
                    onChange={handleChange}
                />
                <input
                    type="number"
                    name="price"
                    value={toy.price}
                    placeholder="Price"
                    onChange={handleChange}
                />
                <input
                    type="text"
                    name="type"
                    value={toy.type}
                    placeholder="Type"
                    onChange={handleChange}
                />
                <label>
                    In Stock:
                    <input
                        type="checkbox"
                        name="inStock"
                        checked={toy.inStock}
                        onChange={handleChange}
                    />
                </label>
                <input
                    type="text"
                    name="imgUrl"
                    value={toy.imgUrl}
                    placeholder="Image URL"
                    onChange={handleChange}
                />
                <button onClick={onSave}>Save</button>
            </form>
        </section>
    )
}
