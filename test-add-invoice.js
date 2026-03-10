async function testAddInvoice() {
    try {
        let guestId = '666666666666666666666666';

        try {
            const userRes = await fetch('http://localhost:3000/users/getusers');
            const userData = await userRes.json();
            const guest = userData.data.find(u => u.role === 'Guest' || u.role === 'User');
            if (guest) {
                guestId = guest._id;
                console.log('Using guest ID:', guestId);
            }
        } catch (e) {
            console.log('Could not fetch users, using dummy ID');
        }

        const payload = {
            guestName: "Test Guest",
            guestId: guestId,
            billingDate: "2025-10-10",
            dueDate: "2025-10-15",
            paymentStatus: "Pending",
            reservationId: null,
            taxRate: 18,
            items: [
                { description: "Test Item 1", amount: 100 },
                { description: "Test Item 2", amount: 200 }
            ]
        };

        const res = await fetch('http://localhost:3000/invoices/add-invoices', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        console.log('Status:', res.status);
        if (!res.ok) {
            console.error('Error Data:', JSON.stringify(data, null, 2));
        } else {
            console.log('Success:', data);
        }

    } catch (error) {
        console.error('Fetch Error:', error);
    }
}

testAddInvoice();
