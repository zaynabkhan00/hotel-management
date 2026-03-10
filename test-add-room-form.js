const fs = require('fs');

async function testAddRoomFormData() {
    try {
        const formData = new FormData();
        formData.append('roomNumber', 'FORM-' + Date.now());
        formData.append('roomType', 'Deluxe Room');
        formData.append('roomPrice', '250');
        formData.append('roomStatus', 'Available');
        formData.append('description', 'Test Description');
        formData.append('size', '400');
        formData.append('capacity', '2');
        formData.append('amenities', JSON.stringify(['WiFi']));

        // Create a blob for the image
        const imageBuffer = fs.readFileSync('dummy.jpg');
        const imageBlob = new Blob([imageBuffer], { type: 'image/jpeg' });
        formData.append('roomImage', imageBlob, 'dummy.jpg');

        const response = await fetch('http://localhost:3000/rooms/add-rooms', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();
        if (response.ok) {
            console.log('SUCCESS:', data);
        } else {
            console.log('ERROR STATUS:', response.status);
            console.log('ERROR DATA:', data);
        }
    } catch (e) {
        console.log('NETWORK ERROR:', e.message);
    }
}

testAddRoomFormData();
