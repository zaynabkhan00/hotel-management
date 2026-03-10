const mongoose = require("mongoose");
const connectDB = require("./Connection/connect");
const roomModel = require("./Model/Admin/roomSchema");
const serviceModel = require("./Model/Guest/serviceSchema");

const seedData = async () => {
    try {
        await connectDB();

        // Clean existing
        await roomModel.deleteMany({});
        await serviceModel.deleteMany({});

        // Seed Rooms
        const rooms = [
            {
                roomNumber: "101",
                roomType: 'Deluxe Ocean View',
                price: 350,
                image: 'room-1.jpg',
                size: '50m²',
                capacity: '2 Adults, 1 Child',
                availability: 3,
                amenities: ['King Bed', 'Ocean View', 'Free WiFi', 'Smart TV', 'Mini Bar'],
                description: 'Wake up to the sound of the ocean in our stunning Deluxe rooms.'
            },
            {
                roomNumber: "201",
                title: 'Executive Suite',
                roomType: 'suite',
                price: 550,
                image: 'room-2.jpg',
                size: '85m²',
                capacity: '2 Adults, 2 Children',
                availability: 1,
                amenities: ['Bedroom & Living Area', 'City View', 'Work Desk', 'Bathtub'],
                description: 'Perfect for business or leisure suites.'
            }
        ];

        await roomModel.insertMany(rooms);

        // Seed Services
        const services = [
            {
                title: "Gastronomic Excellence",
                subtitle: "MICHELIN INSPIRED DINING",
                image: "services.jpg",
                description: "Embark on a culinary journey where every plate is a masterpiece.",
                icon: "Utensils",
                features: ["Private Chef Tables", "Rare Wine Cellar"],
                category: "Gastronomy"
            }
        ];

        await serviceModel.insertMany(services);

        console.log("Database seeded successfully");
        process.exit();
    } catch (e) {
        console.error("Seeding failed:", e);
        process.exit(1);
    }
};

seedData();
