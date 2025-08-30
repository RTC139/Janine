import React, { Component } from 'react';
import './BirthdayCake.css'; // Assuming you will create a CSS file for styling

class BirthdayCake extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isOpen: false
        };
    }

    handleClick = () => {
        this.setState(prevState => ({
            isOpen: !prevState.isOpen
        }));
    }

    render() {
        return (
            <div className="birthday-cake" onClick={this.handleClick}>
                <div className={`cake ${this.state.isOpen ? 'open' : ''}`}>
                    <div className="cake-top">🎂</div>
                    <div className="cake-body">
                        {this.state.isOpen && (
                            <div className="birthday-note">
                                Happy Birthday! 🎉
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }
}

export default BirthdayCake;