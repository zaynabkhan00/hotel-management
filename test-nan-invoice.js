async function testNaNInvoice() {
    try {
        let guestId = '666666666666666666666666';

        try {
            const userRes = await fetch('http://localhost:3000/users/getusers');
            const userData = await userRes.json();
            const guest = userData.data.find(u => u.role === 'Guest' || u.role === 'User');
            if (guest) guestId = guest._id;
        } catch (e) { }

        const payload = {
            guestName: "Test Guest",
            guestId: guestId,
            billingDate: "2025-10-10",
            dueDate: "2025-10-15",
            paymentStatus: "Pending",
            reservationId: null,
            items: [
                { description: "Test Item 1", amount: "NOT_A_NUMBER" } // Invalid Number
            ]
        };

        // Note: checking if backend handles string that casts to NaN
        // In frontend it does Number("abc") which is NaN.
        // JSON.stringify(NaN) becomes "null".
        // So let's send null.

        const payloadNaN = {
            ...payload,
            items: [
                { description: "Test Item 1", amount: null }
            ]
        }

        console.log("Sending payload with null amount...");
        const res = await fetch('http://localhost:3000/invoices/add-invoices', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payloadNaN)
        });

        const data = await res.json();
        console.log('Status:', res.status);
        console.log('Response:', JSON.stringify(data, null, 2));

    } catch (error) {
        console.error('Fetch Error:', error);
    }
}

testNaNInvoice();
