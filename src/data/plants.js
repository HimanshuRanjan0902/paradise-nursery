const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

export const categories = [
  {
    name: "Easy-care favorites",
    description: "A little greenery, without the guesswork.",
    plants: [
      { id: 1, name: "Golden Pothos", price: 18, image: photo("photo-1501004318641-b39e6451bec6"), description: "Trailing heart-shaped leaves that brighten shelves and corners." },
      { id: 2, name: "Snake Plant", price: 24, image: photo("photo-1593482892290-f54927ae2b7b"), description: "Sculptural upright leaves and a wonderfully easy-going nature." },
      { id: 3, name: "ZZ Plant", price: 28, image: photo("photo-1632207691143-643e2f6e6c69"), description: "Glossy leaves that look lush with very little fuss." },
      { id: 4, name: "Spider Plant", price: 16, image: photo("photo-1572688484438-313a6e50c333"), description: "Cheerful arching foliage that looks lovely in a hanging pot." },
      { id: 5, name: "Rubber Plant", price: 32, image: photo("photo-1509423350716-97f9360b4e09"), description: "Bold, glossy leaves make this plant a natural focal point." },
      { id: 6, name: "Peace Lily", price: 26, image: photo("photo-1593691509543-c55fb32e5cee"), description: "Elegant deep-green foliage with graceful white blooms." }
    ]
  },
  {
    name: "Statement plants",
    description: "Standout leaves for spaces that make a statement.",
    plants: [
      { id: 7, name: "Monstera Deliciosa", price: 38, image: photo("photo-1614594975525-e45190c55d0b"), description: "Iconic split leaves bring a tropical feel to your room." },
      { id: 8, name: "Bird of Paradise", price: 58, image: photo("photo-1597055181300-a8b3e8f5c5a4"), description: "Large upright leaves create an instant indoor jungle mood." },
      { id: 9, name: "Fiddle Leaf Fig", price: 52, image: photo("photo-1509423350716-97f9360b4e09"), description: "A sculptural tree with broad, violin-shaped leaves." },
      { id: 10, name: "Calathea Orbifolia", price: 34, image: photo("photo-1597055181449-5e2c1f4f0a1d"), description: "Round leaves with delicate silver-green striping." },
      { id: 11, name: "Areca Palm", price: 42, image: photo("photo-1512428813834-c702c7702b78"), description: "Feathery fronds add soft movement and a relaxed feel." },
      { id: 12, name: "Philodendron", price: 29, image: photo("photo-1593691509543-c55fb32e5cee"), description: "Lush foliage with a beautiful, naturally flowing shape." }
    ]
  },
  {
    name: "Small-space greens",
    description: "Small plants with plenty of personality.",
    plants: [
      { id: 13, name: "Aloe Vera", price: 14, image: photo("photo-1509423350716-97f9360b4e09"), description: "A sunny-window favorite with architectural succulent leaves." },
      { id: 14, name: "Jade Plant", price: 19, image: photo("photo-1501004318641-b39e6451bec6"), description: "A compact succulent with plump leaves and a tree-like form." },
      { id: 15, name: "String of Pearls", price: 22, image: photo("photo-1459156212016-c812468e2115"), description: "Delicate bead-like leaves spill beautifully over the pot." },
      { id: 16, name: "Bird's Nest Fern", price: 25, image: photo("photo-1497250681960-ef046c08a56e"), description: "Fresh rippled fronds form a soft, sculptural rosette." },
      { id: 17, name: "Chinese Money Plant", price: 21, image: photo("photo-1485955900006-10f4d324d411"), description: "Round coin-shaped leaves on playful upright stems." },
      { id: 18, name: "Mini Cactus", price: 12, image: photo("photo-1459411552884-841db9b3cc2a"), description: "A tiny desert character that loves a bright spot." }
    ]
  }
];