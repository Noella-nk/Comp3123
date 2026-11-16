/**
 Define Student as a class component and then later inject 
 this into App component by instantiating it inside
 */
import { Component } from "react"

class Student extends Component {
    // Can use the default constructor instead, but since
    // we want to initialize tht constructor
    constructor({studentId}) {
        // Instead of using props.student, we can 
        // use the super

        // The first thing 
        super(props)
        this.regularProperty = "regular property, this does not hook into react"

        // Define internal data variables for this class component
        this.state = {
            studentId: studentId,
            firstName: "Noela",
        }

        this.showMessage = this.showMessage.bind(this)
    }

    // Helper methods
    // Regular syntax method - must bind the context of the
    // "this" keyword to it in the constructor
    showMessage() {
        alert("Welcome " + this.state.firstName)
    }

    // Arrow function syntax method - the binding is automatically done for you
    incrementEventHandler = () => {
        this.regularProperty = "Updated: " + this.regularProperty
        console.log(this.regularProperty)
        this.setState({
            studentId: this.state.studentId + 1
        })
    }

    // 
    eventHandlerPrinter = (event) => {
        console.log(event)
        console.log(event.target.name + " ; " + event.target.value)
    }

    readName = (event) => {
        this.setState({})
    }

    //Required method for every component
    render() {
        console.log("Student class component is about to render")
        return(
            <section>
                <h2>Student Class Component</h2>
                <p>regularProperty: {this.regularProperty}</p>
                <p>studentId: {this.state.studentId}</p>
                <p>State: {JSON.stringify(this.state)}</p>
                <input name="firstName" onChange={this.readName} />
                <br />
                <button 
                name="buttonEvent" 
                value="Event" 
                onClick={(event) => this.eventHandlerPrinter(event)}>
                </button>
                <button onClick={this.showMessage}>Show Message</button>
            </section>
        )
    }

    componentDidMount() {
        console.log("Component just mounted")
    }
    shouldComponentUpdate(newProps, newState) {
        console.log("Component")
    }
}