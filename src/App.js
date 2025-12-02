import React, { Component } from "react";
import "./App.css";
import logo from "./logo.svg"; 

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "ILyes Kraiem",
        bio:
          "Future Software engineer. Passionate about systems, optimization and building things that actually work.",
        imgSrc: logo, 
        profession: "Software engineer & Cybersecurity Consultant (in progress)",
      },
      shows: false,
      elapsedSeconds: 0,
    };
  }

  componentDidMount() {
    
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        elapsedSeconds: prevState.elapsedSeconds + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    
    clearInterval(this.intervalId);
  }

  handleToggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, elapsedSeconds } = this.state;

    return (
      <div className="app-root">
        <div className="timer-bar">
          <span className="timer-label">⏱ Time since mount:</span>
          <span className="timer-value">{elapsedSeconds} s</span>
        </div>

        <div className="profile-card">
          <h1 className="app-title">React State</h1>
          <p className="app-subtitle">
            Toggle the button below to show / hide the profile.
          </p>

          <button
            className="toggle-btn"
            onClick={this.handleToggleShow}
          >
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {shows && (
            <div className="person-content">
              <div className="person-image-wrapper">
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  className="person-image"
                />
              </div>

              <div className="person-info">
                <h2 className="person-name">{person.fullName}</h2>
                <p className="person-profession">{person.profession}</p>
                <p className="person-bio">{person.bio}</p>

                <div className="person-extra">
                  <span className="person-tag">
                    Age: <strong>19</strong>
                  </span>
                  <span className="person-tag">
                    Status: <strong>Grinding 💼</strong>
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;
