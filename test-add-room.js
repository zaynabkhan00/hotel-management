async function testAddRoom() {
    try {
        const response = await fetch('http://localhost:3000/rooms/add-rooms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                roomNumber: 'TEST-' + Date.now(),
                roomType: 'Deluxe Room',
                roomPrice: 250,
                roomStatus: 'Available',
                description: 'Test Room Description',
                size: '400 sq ft',
                capacity: '2 Persons',
                amenities: JSON.stringify(['WiFi', 'TV'])
            })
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

testAddRoom();
