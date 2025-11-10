const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// Sample menu items
const menuItems = [
  {
    name: 'Bicol Express',
    description: 'Spicy pork in coconut milk',
    price: 150,
    category: 'Main Course',
    imageUrl: ''
  },
  {
    name: 'Laing',
    description: 'Taro leaves in coconut milk with chili',
    price: 120,
    category: 'Main Course',
    imageUrl: ''
  },
  {
    name: 'Pinangat',
    description: 'Taro leaves stuffed with shrimp and fish',
    price: 130,
    category: 'Main Course',
    imageUrl: ''
  },
  {
    name: 'Puto',
    description: 'Filipino steamed rice cake',
    price: 50,
    category: 'Dessert',
    imageUrl: ''
  },
  {
    name: 'Sapin-Sapin',
    description: 'Layered glutinous rice dessert',
    price: 60,
    category: 'Dessert',
    imageUrl: ''
  }
];

// Seed function
const seedDB = async () => {
  try {
    await MenuItem.deleteMany(); // Optional: clears existing items
    const inserted = await MenuItem.insertMany(menuItems);
    console.log(`✅ Seeded ${inserted.length} menu items`);
    process.exit();
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
