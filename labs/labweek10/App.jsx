/*
 Purpose: 
 Define the top level component where we will later
 be able to inject other class and functional components into
 */

 import { useState } from "react"
 import "./index.css"
// later import your class and functional components here to inject
// into App

function App() {

    /*const [showStudent, setShowStudent] = useState(true)
    
    // This return in App function componrnt is returning 
    // from the implicit render() method
    return (
        <article>
            <h1>Week 10 - React Events and Lifecycle</h1>

            <button onClick={() => setShowStudent(!showStudent)}>
                {showStudent ? "Hide" : "Show"} Student
            </button>
            {showStudent}
        </article>
    )*/

    const [formData, setFormData] = useState({
        email: "",
        fullName: "",
        address: "",
        city: "",
        province: "",
        postalCode: "",
    })

    const [submittedData, setSubmittedData] = useState(null)

    const handleChange = (event) => {
        const {name, value} = event.target
        setFormData({...formData, [name]: value})
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        setSubmittedData({ ...formData})
    }

    return(
        <div className="container">
            <h1>Data Entry Form</h1>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Full Name:</label>
                    <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Address:</label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>City:</label>
                    <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Province:</label>
                    <select
                        name="province"
                        value={formData.province}
                        onChange={handleChange}
                        required >
                        <option value="">Select Province</option>
                        <option value="Alberta">Alberta</option>
                        <option value="British Columbia">British Columbia</option>
                        <option value="Manitoba">Manitoba</option>
                        <option value="New Brunswick">New Brunswick</option>
                        <option value="Newfoundland and Labrador">
                            Newfoundland and Labrador
                        </option>
                        <option value="Nova Scotia">Nova Scotia</option>
                        <option value="Ontario">Ontario</option>
                        <option value="Prince Edward Island">
                            Prince Edward Island
                        </option>
                        <option value="Quebec">Quebec</option>
                        <option value="Saskatchewan">Saskatchewan</option>
                        <option value="Northwest Territories">Northwest Territories</option>
                        <option value="Nunavut">Nunavut</option>
                        <option value="Yukon">Yukon</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Postal Code:</label>
                    <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">Submit</button>

            </form>

            {submittedData && (
                <div className="result">
                    <h2>Submitted Information</h2>
                    <table className="result-table">
                        <tbody>
                            <tr>
                                <td>Email:</td>
                                <td>{submittedData.email}</td>
                            </tr>
                            <tr>
                                <td>Full Name:</td>
                                <td>{submittedData.fullName}</td>
                            </tr>
                            <tr>
                                <td>Address:</td>
                                <td>{submittedData.address}</td>
                            </tr>
                            <tr>
                                <td>City:</td>
                                <td>{submittedData.city}</td>
                            </tr>
                            <tr>
                                <td>Province:</td>
                                <td>{submittedData.province}</td>
                            </tr>
                            <tr>
                                <td>Postal Code:</td>
                                <td>{submittedData.postalCode}</td>
                            </tr>
                        </tbody>
                    </table>

                </div>
            )}

        </div>
    )
}

export default App