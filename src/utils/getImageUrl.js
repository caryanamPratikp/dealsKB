const LAPTOP_MOCK_IMAGES = [
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80', // Apple MacBook Pro
  'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80', // Dell XPS
  'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80', // HP EliteBook
  'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80', // Lenovo ThinkPad
  'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80', // Asus ROG Gaming
  'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80', // MSI Gaming
  'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80'  // Apple MacBook Air
];

export const getImageUrl = (imagePath, seed = 0) => {
  if (imagePath && imagePath.startsWith('http')) {
    return imagePath;
  }
  if (imagePath && imagePath.startsWith('blob:')) {
    return imagePath;
  }
  // Fallback to a mock image based on seed
  const index = Math.abs(seed) % LAPTOP_MOCK_IMAGES.length;
  return LAPTOP_MOCK_IMAGES[index];
};
