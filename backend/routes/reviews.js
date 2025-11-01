const express = require('express');
const router = express.Router();
const db = require('../config/firebase');

// Mock data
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
  },
  {
    id: '2',
    restaurantId: '1',
    userId: '3',
    userName: 'Mike Chen',
    userAvatar: 'https://ui-avatars.com/api/?name=Mike+Chen&background=random',
    rating: 4,
    comment: 'Great food and atmosphere.',
    visitDate: '2024-01-14',
    createdAt: '2024-01-15T14:20:00Z'
  }
];

// Get reviews for a restaurant
router.get('/restaurant/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    console.log(`📝 Getting reviews for restaurant: ${restaurantId}`);
    
    const reviews = mockReviews.filter(review => review.restaurantId === restaurantId);
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get reviews by user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    console.log(`👤 Getting reviews for user: ${userId}`);
    
    const reviews = mockReviews.filter(review => review.userId === userId);
    res.json(reviews);
  } catch (error) {
    console.error('Error fetching user reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add new review
router.post('/', async (req, res) => {
  try {
    const { restaurantId, rating, comment, visitDate } = req.body;
    console.log(`➕ Adding new review for restaurant: ${restaurantId}`);
    
    const reviewData = {
      id: Date.now().toString(),
      restaurantId,
      rating,
      comment,
      visitDate,
      userId: 'mock-user-id',
      userName: 'Mock User',
      userAvatar: 'https://ui-avatars.com/api/?name=Mock+User&background=random',
      createdAt: new Date().toISOString()
    };

    mockReviews.push(reviewData);
    res.status(201).json(reviewData);
  } catch (error) {
    console.error('Error adding review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update review
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comment, visitDate } = req.body;
    console.log(`✏️ Updating review: ${id}`);
    
    const reviewIndex = mockReviews.findIndex(review => review.id === id);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    mockReviews[reviewIndex] = {
      ...mockReviews[reviewIndex],
      rating,
      comment,
      visitDate,
      updatedAt: new Date().toISOString()
    };

    res.json(mockReviews[reviewIndex]);
  } catch (error) {
    console.error('Error updating review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete review
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`🗑️ Deleting review: ${id}`);
    
    const reviewIndex = mockReviews.findIndex(review => review.id === id);
    
    if (reviewIndex === -1) {
      return res.status(404).json({ error: 'Review not found' });
    }

    mockReviews.splice(reviewIndex, 1);
    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error deleting review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;