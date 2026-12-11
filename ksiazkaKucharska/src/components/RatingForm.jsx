import { useState } from "react"

function RatingForm() {
    const [name, setName] = useState("")
    const [rating, setRating] = useState(0)
    const [comment, setComment] = useState("")
    const [errors, setErrors] = useState({})
    const [submitting, setSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)

    function validate(name, rating, comment) {
        const errs = {}
        if (!name.trim()) errs.name = "Imię jest wymagane"
        else if (name.trim().length < 3) errs.name = "Imię musi mieć co najmniej 3 znaki"
        if (!rating) errs.rating = "Ocena jest wymagana"
        if (!comment.trim()) errs.comment = "Komentarz jest wymagany"
        else if (comment.trim().length < 10) errs.comment = "Komentarz musi mieć co najmniej 10 znaków"

        return errs
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const errs = validate(name, rating, comment)
        setErrors(errs)
        if (Object.keys(errs).length > 0) {
            return
        }

        setSubmitting(true)
        setSuccess(false)

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, rating, comment }),
            })

            if (!response.ok) {
                throw new Error("Nie udało się wysłać oceny")
            }

            setSuccess(true)
            setName("")
            setRating(0)
            setComment("")
        }
        catch {
            setErrors({
                submit: "Nie udało się wysłać oceny",
            })
        }
        finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="rating-form-wrapper">
            {success && <p className="success-message" role="status">Dziękujemy za ocenę!</p>}
            <form className="rating-form" onSubmit={handleSubmit} noValidate>
                <label htmlFor="name">Imię</label>
                <input value={name} type="text" name="name" id="name" onChange={(e) => setName(e.target.value)} />
                {errors.name && <p className="field-error">{errors.name}</p>}

                <label htmlFor="rating">Ocena</label>
                <select value={rating} name="rating" id="rating" onChange={(e) => setRating(Number(e.target.value))}>
                        <option value={0}>Wybierz ocenę</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                        <option value={3}>3</option>
                        <option value={4}>4</option>
                        <option value={5}>5</option>
                </select>
                {errors.rating && <p className="field-error">{errors.rating}</p>}

                <label htmlFor="comment">Komentarz</label>
                <textarea value={comment} name="comment" id="comment" rows="4" onChange={(e) => setComment(e.target.value)} />
                {errors.comment && <p className="field-error">{errors.comment}</p>}
                {errors.submit && <p className="field-error">{errors.submit}</p>}

                <button className="button button-primary" disabled={submitting} type="submit">
                    {submitting ? "Wysyłanie..." : "Wyślij ocenę"}
                </button>
            </form>
        </div>
    )
}

export default RatingForm