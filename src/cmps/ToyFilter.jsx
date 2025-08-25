import { useState, useEffect, useRef } from "react"
import { utilService } from "../services/util.service.js"

const LABEL_OPTIONS = [
  'On wheels','Box game','Art','Baby','Doll','Puzzle','Outdoor','Battery Powered'
]

export function ToyFilter({ filterBy, onSetFilter }) {
  const [localFilter, setLocalFilter] = useState({ ...filterBy })
  const debouncedSetFilter = useRef(utilService.debounce(onSetFilter, 300))

  // Only push changes when localFilter changes
  useEffect(() => {
    debouncedSetFilter.current(localFilter)
  }, [localFilter])

  function handleChange({ target }) {
    let { name, value, type, selectedOptions } = target

    if (type === "select-multiple") value = Array.from(selectedOptions, o => o.value)
    else if (name === "inStock") value = value === "all" ? undefined : value === "true"
    else if (type === "number") value = +value

    setLocalFilter(prev => ({ ...prev, [name]: value }))
  }

  return (
    <section className="toy-filter">
      <div className="flex column">
        <label htmlFor="txt">Name</label>
        <input
          id="txt"
          name="txt"
          type="text"
          placeholder="By name"
          value={localFilter.txt || ""}
          onChange={handleChange}
        />

        <label htmlFor="inStock">In stock</label>
        <select
          id="inStock"
          name="inStock"
          value={localFilter.inStock ?? "all"}
          onChange={handleChange}
        >
          <option value="all">All</option>
          <option value="true">In stock</option>
          <option value="false">Out of stock</option>
        </select>

        <label htmlFor="labels">Labels</label>
        <select
          id="labels"
          name="labels"
          multiple
          value={localFilter.labels || []}
          onChange={handleChange}
        >
          {LABEL_OPTIONS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>

        <label htmlFor="sortBy">Sort by</label>
        <select
          id="sortBy"
          name="sortBy"
          value={localFilter.sortBy || ""}
          onChange={handleChange}
        >
          <option value="">No sorting</option>
          <option value="name">Name (A–Z)</option>
          <option value="price">Price (low→high)</option>
          <option value="created">Created (new→old)</option>
        </select>
      </div>
    </section>
  )
}
