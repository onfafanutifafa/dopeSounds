const audioElements = document.querySelectorAll('audio');   
document.addEventListener('keydown', (event) => {
    const key = event.key;
    switch (key) {
        case 'a':
            audioElements[0].src = 'sounds/sound1.mp3';
            audioElements[0].play();
            break;
        case 's':
            audioElements[1].src = 'sounds/sound2.mp3';
            audioElements[1].play();
            break;
        case 'd':
            audioElements[2].src = 'sounds/sound3.mp3';
            audioElements[2].play();
            break;
        case 'f':
            audioElements[3].src = 'sounds/sound4.mp3';
            audioElements[3].play();
            break;
        case 'g':
            audioElements[4].src = 'sounds/sound5.mp3';
            audioElements[4].play();
            break;            
        default:
            console.log('Key not mapped to any sound.');
    }
}); 


// Optional: Add click event listeners to audio elements for mouse interaction
audioElements.forEach((audioElement, index) => {
    audioElement.addEventListener('click', () => {
        switch (index) {
            case 0:
                audioElement.src = 'sounds/sound1.mp3';
                break;
            case 1:
                audioElement.src = 'sounds/sound2.mp3';
                break;
            case 2:
                audioElement.src = 'sounds/sound3.mp3';
                break;
            case 3:
                audioElement.src = 'sounds/sound4.mp3';
                break;
            case 4:
                audioElement.src = 'sounds/sound5.mp3';
                break;            
        }
        audioElement.play();
    });
});     



// Note: Ensure that the sound files (sound1.mp3, sound2.mp3, etc.) are placed in a folder named 'sounds' in the same directory as this script.     
// Also, make sure to handle user interactions properly to comply with browser autoplay policies.
// This code listens for keydown events and plays different sounds based on the pressed key. It also allows clicking on audio elements to play sounds.
// You can expand the switch cases to include more keys and sounds as needed.
// Remember to test the implementation across different browsers for compatibility.
// Enjoy creating your dope soundboard!

