const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// Mock data
const mockRestaurants = [
  {
    id: '1',
    name: 'La Bella Italia',
    cuisine: 'Italian',
    image: 'https://images.unsplash.com/photo-1516100882582-96c3a05fe590?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Authentic Italian cuisine with homemade pasta and wood-fired pizza.',
    averageRating: 4.5,
    reviewCount: 128,
    location: 'Downtown',
    priceRange: '$$',
    createdBy: 'mock-user',
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Dragon Palace',
    cuisine: 'Chinese',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    description: 'Traditional Chinese dishes with modern flair and exceptional service.',
    averageRating: 4.2,
    reviewCount: 89,
    location: 'Chinatown',
    priceRange: '$$',
    createdBy: 'mock-user',
    createdAt: new Date().toISOString()
  }
];

const mockReviews = [
  {
    id: '1',
    restaurantId: '1',
    userId: '2',
    userName: 'Sarah Johnson',
    userAvatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=random',
    rating: 5,
    comment: 'Absolutely amazing! The pasta was fresh and flavorful.',
    visitDate: '2024-01-15',
    createdAt: '2024-01-16T10:30:00Z'
  }
];

// Get all restaurants
router.get('/', async (req, res) => {
  try {
    console.log('📋 Getting all restaurants');
    res.json(mockRestaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search restaurants
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    console.log(`🔍 Searching restaurants for: ${q}`);
    
    if (!q) {
      return res.json(mockRestaurants);
    }

    const filtered = mockRestaurants.filter(restaurant => 
      restaurant.name.toLowerCase().includes(q.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(q.toLowerCase()) ||
      restaurant.location.toLowerCase().includes(q.toLowerCase())
    );

    res.json(filtered);
  } catch (error) {
    console.error('Error searching restaurants:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get restaurant by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`📖 Getting restaurant with ID: ${id}`);
    
    const restaurant = mockRestaurants.find(r => r.id === id);
    
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add new restaurant
router.post('/', async (req, res) => {
  try {
    const { name, cuisine, location, description, priceRange, image } = req.body;
    console.log(`➕ Adding new restaurant: ${name}`);
    
    const restaurantData = {
      id: Date.now().toString(),
      name,
      cuisine,
      location,
      description,
      priceRange,
      image: image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      averageRating: 0,
      reviewCount: 0,
      createdBy: 'mock-user',
      createdAt: new Date().toISOString()
    };

    mockRestaurants.push(restaurantData);
    
    res.status(201).json(restaurantData);
  } catch (error) {
    console.error('Error adding restaurant:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;