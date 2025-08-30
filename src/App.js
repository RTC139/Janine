import React, { useState } from 'react';
import BirthdayCake from './components/BirthdayCake';

function App() {
    const [isNoteVisible, setNoteVisible] = useState(false);

    const handleCakeClick = () => {
        setNoteVisible(!isNoteVisible);
    };

    return (
        <div className="App">
            <h1>Happy Birthday!</h1>
            <BirthdayCake onClick={handleCakeClick} />
            {isNoteVisible && <div className="birthday-note">Wishing you a day filled with love and cheer! Happy Birthday!</div>}
        </div>
    );
}

export default App;