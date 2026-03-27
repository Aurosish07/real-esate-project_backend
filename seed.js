const { User, Property, sequelize } = require('./models');

const seedData = async () => {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced (tables recreated).');

    // Create admin user
    const admin = await User.create({
      name: 'Rajesh Sharma',
      email: 'admin@realestate.com',
      passwordHash: 'Admin@123',
      role: 'admin'
    });

    // Create agent users
    const agent1 = await User.create({
      name: 'Priya Patel',
      email: 'priya@realestate.com',
      passwordHash: 'Agent@123',
      role: 'agent'
    });

    const agent2 = await User.create({
      name: 'Arjun Mehra',
      email: 'arjun@realestate.com',
      passwordHash: 'Agent@123',
      role: 'agent'
    });

    const agent3 = await User.create({
      name: 'Sneha Kapoor',
      email: 'sneha@realestate.com',
      passwordHash: 'Agent@123',
      role: 'agent'
    });

    console.log('Users created:');
    console.log('  Admin: admin@realestate.com / Admin@123');
    console.log('  Agent: priya@realestate.com / Agent@123');
    console.log('  Agent: arjun@realestate.com / Agent@123');
    console.log('  Agent: sneha@realestate.com / Agent@123');

    const properties = [
      // === MUMBAI === (3 properties)
      {
        title: 'Luxury Sea-View Penthouse',
        description: 'An exclusive penthouse occupying the entire 42nd floor with panoramic Arabian Sea views. Features 4 bedrooms with walk-in closets, Italian marble flooring, a gourmet Poggenpohl kitchen, private infinity pool on the terrace, home theater, and wine cellar. Located in South Mumbai\'s most prestigious address with 24/7 concierge, valet parking, and helipad access.',
        address: '42 Altamount Road, Cumballa Hill',
        city: 'Mumbai',
        price: 85000000,
        bedrooms: 4,
        bathrooms: 5,
        area: 6500,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
          'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
          'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80'
        ],
        amenities: ['Infinity Pool', 'Home Theater', 'Wine Cellar', 'Helipad', 'Concierge', 'Valet Parking', 'Smart Home', 'Gym'],
        lat: 18.9653, lng: 72.8050,
        listedBy: admin.id
      },
      {
        title: 'Modern 2BHK in Bandra West',
        description: 'Stylishly designed compact apartment in the heart of Bandra. Open-plan living with large French windows overlooking lush green gardens. Features modular kitchen with chimney, split ACs, designer bathrooms, and covered car parking. Walking distance to Linking Road, Carter Road promenade, and top restaurants.',
        address: '14 Turner Road, Bandra West',
        city: 'Mumbai',
        price: 9500000,
        bedrooms: 2,
        bathrooms: 2,
        area: 1050,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
          'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80'
        ],
        amenities: ['Parking', 'Gym', 'Power Backup', 'Intercom', 'CCTV', 'Children Play Area'],
        lat: 19.0596, lng: 72.8295,
        listedBy: agent1.id
      },
      {
        title: 'Beachfront Villa with Private Garden',
        description: 'A rare beachfront villa on Juhu Beach with direct ocean access. This 5-bedroom colonial-style villa features a sprawling 2000 sqft private garden, covered patio, outdoor jacuzzi, and servant quarters. Wooden beam ceilings, antique fixtures, and hand-laid mosaic tiles add old-world charm. Perfect for a family seeking luxury by the sea.',
        address: '7 Juhu Tara Road',
        city: 'Mumbai',
        price: 120000000,
        bedrooms: 5,
        bathrooms: 6,
        area: 8000,
        propertyType: 'Villa',
        status: 'Pending',
        imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'
        ],
        amenities: ['Private Beach Access', 'Jacuzzi', 'Garden', 'Servant Quarter', 'Parking', 'CCTV', 'Modular Kitchen'],
        lat: 19.0988, lng: 72.8267,
        listedBy: admin.id
      },

      // === BANGALORE === (3 properties)
      {
        title: 'Premium 3BHK near IT Corridor',
        description: 'Spacious 3-bedroom apartment in a premium gated community near Whitefield IT Park. Features an open kitchen with granite countertops, vitrified tile flooring, and balconies from all bedrooms. Community amenities include Olympic-sized pool, tennis courts, jogging track, and an amphitheater. 10-minute drive to major tech campuses.',
        address: '15 ITPL Main Road, Whitefield',
        city: 'Bangalore',
        price: 12500000,
        bedrooms: 3,
        bathrooms: 2,
        area: 1850,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'
        ],
        amenities: ['Swimming Pool', 'Tennis Court', 'Jogging Track', 'Clubhouse', 'Gym', 'Power Backup', 'Amphitheater'],
        lat: 12.9698, lng: 77.7500,
        listedBy: agent2.id
      },
      {
        title: 'Elegant Independent House in Indiranagar',
        description: 'Newly constructed 4-bedroom independent house in a prime Indiranagar location. Ground + 2 floors with dedicated living areas on each floor, a rooftop terrace with BBQ area, private garden, and a 2-car garage. Teak wood interiors, imported sanitaryware, VRV central AC, and solar panels. Walk to 100 Feet Road and Indiranagar metro.',
        address: '22 12th Main, HAL 2nd Stage, Indiranagar',
        city: 'Bangalore',
        price: 35000000,
        bedrooms: 4,
        bathrooms: 4,
        area: 3200,
        propertyType: 'House',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80'
        ],
        amenities: ['Garden', 'Rooftop Terrace', 'BBQ Area', 'Garage', 'Solar Panels', 'Central AC', 'Study Room'],
        lat: 12.9784, lng: 77.6408,
        listedBy: agent1.id
      },
      {
        title: 'Budget 1BHK Studio in Electronic City',
        description: 'Affordable and well-planned 1-bedroom studio apartment ideal for working professionals. Compact yet functional with a semi-open kitchen, bathroom with geyser, and a wide balcony. Located in a well-maintained complex with security, power backup, and water supply. Close to Infosys and Wipro campuses.',
        address: 'Phase 1, Electronic City',
        city: 'Bangalore',
        price: 3200000,
        bedrooms: 1,
        bathrooms: 1,
        area: 550,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'
        ],
        amenities: ['Power Backup', 'Water Supply', '24/7 Security', 'Parking'],
        lat: 12.8440, lng: 77.6739,
        listedBy: agent3.id
      },

      // === DELHI / NCR === (3 properties)
      {
        title: 'Heritage Bungalow in Lutyens Delhi',
        description: 'A magnificent heritage bungalow spread across half an acre in the heart of Lutyens\' Delhi. Built in the 1930s and meticulously restored, it features 6 spacious bedrooms, vintage wooden staircases, a grand library, a ballroom-sized living area, wrap-around veranda, and manicured English gardens with a fountain. Includes two servant quarters and a separate garage block.',
        address: '8 Prithviraj Road, Lutyens Zone',
        city: 'Delhi',
        price: 250000000,
        bedrooms: 6,
        bathrooms: 7,
        area: 12000,
        propertyType: 'House',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
        ],
        amenities: ['Garden', 'Library', 'Servant Quarter', 'Fountain', 'Garage', 'Veranda', 'Security'],
        lat: 28.5948, lng: 77.2128,
        listedBy: admin.id
      },
      {
        title: 'Ultra-Modern 3BHK in Noida',
        description: 'Brand new 3-bedroom apartment in a luxury high-rise in Sector 150, Noida. Floor-to-ceiling windows with panoramic Yamuna Expressway views. Modular Italian kitchen, wooden flooring in bedrooms, motorized curtains, and smart door locks. Tower amenities include infinity pool, sky lounge, squash court, and co-working space.',
        address: 'Tower A, Supertech Supernova, Sector 94',
        city: 'Noida',
        price: 15000000,
        bedrooms: 3,
        bathrooms: 3,
        area: 2100,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80',
          'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
          'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80'
        ],
        amenities: ['Infinity Pool', 'Sky Lounge', 'Squash Court', 'Co-working Space', 'Smart Home', 'Gym', 'Concierge'],
        lat: 28.5668, lng: 77.3547,
        listedBy: agent2.id
      },
      {
        title: 'Farmhouse Villa in Chattarpur',
        description: 'An expansive farmhouse-style villa set on a 1-acre plot in the green belt of Chattarpur. Features 4 bedrooms with en-suite baths, a large central courtyard with a banyan tree, outdoor swimming pool, horse stable, and a beautiful organic vegetable garden. The main house has exposed brick and timber frame construction with modern plumbing and electrical.',
        address: '15 Gadaipur Road, Chattarpur',
        city: 'Delhi',
        price: 45000000,
        bedrooms: 4,
        bathrooms: 4,
        area: 5500,
        propertyType: 'Villa',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
          'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80'
        ],
        amenities: ['Swimming Pool', 'Horse Stable', 'Organic Garden', 'Courtyard', 'Parking', 'Servant Quarter', 'BBQ Area'],
        lat: 28.4962, lng: 77.1727,
        listedBy: agent1.id
      },

      // === PUNE === (2 properties)
      {
        title: 'Cozy 2BHK near Hinjewadi IT Park',
        description: 'A smartly designed 2-bedroom apartment in a newly launched township near Hinjewadi Phase 3. Features efficient layouts with maximum usable space, modular kitchen, premium CP fittings, and a utility area. The township includes a massive clubhouse, cricket net practice area, cycling track, and a dog park. Excellent connectivity to Mumbai-Pune Expressway.',
        address: '201 Palm Heights, Hinjewadi Phase 3',
        city: 'Pune',
        price: 5500000,
        bedrooms: 2,
        bathrooms: 1,
        area: 950,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
          'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&q=80'
        ],
        amenities: ['Clubhouse', 'Cricket Nets', 'Cycling Track', 'Dog Park', 'Parking', 'Power Backup', 'Lift'],
        lat: 18.5912, lng: 73.7388,
        listedBy: agent3.id
      },
      {
        title: 'Riverside Villa in Koregaon Park',
        description: 'A charming 3-bedroom villa nestled along the Mula-Mutha River in upscale Koregaon Park. Features a large open terrace overlooking the river, a private garden with mature trees, and a separate studio space ideal as an office or art room. The interiors blend contemporary design with bohemian touches. Walking distance to Osho Ashram and top dining spots.',
        address: '5 North Main Road, Koregaon Park',
        city: 'Pune',
        price: 28000000,
        bedrooms: 3,
        bathrooms: 3,
        area: 3500,
        propertyType: 'Villa',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
          'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'
        ],
        amenities: ['River View', 'Garden', 'Studio Space', 'Terrace', 'Parking', 'Security'],
        lat: 18.5362, lng: 73.8940,
        listedBy: agent2.id
      },

      // === CHENNAI === (2 properties)
      {
        title: 'Seafront Apartment in ECR',
        description: 'Wake up to the sound of waves in this stunning 3-bedroom apartment on East Coast Road. Floor-to-ceiling windows frame the Bay of Bengal in every room. Features imported wooden flooring, a chef\'s kitchen with Bosch appliances, and a private deck. Building has direct beach access, a horizon pool, spa, and a beachside restaurant.',
        address: '90 East Coast Road, Neelankarai',
        city: 'Chennai',
        price: 22000000,
        bedrooms: 3,
        bathrooms: 3,
        area: 2400,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
          'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80',
          'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80'
        ],
        amenities: ['Beach Access', 'Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Concierge', 'Deck'],
        lat: 12.9518, lng: 80.2514,
        listedBy: admin.id
      },
      {
        title: 'Traditional Chettinad House',
        description: 'A beautifully restored Chettinad-style house in the residential enclave of Alwarpet. Features 4 bedrooms with original Burma teak pillars, Athangudi tile flooring, a classic inner courtyard, and a modern extension with European kitchen and bathrooms. Air-conditioned throughout with discreetly placed split units that preserve the heritage aesthetic.',
        address: '18 TTK Road, Alwarpet',
        city: 'Chennai',
        price: 38000000,
        bedrooms: 4,
        bathrooms: 3,
        area: 3800,
        propertyType: 'House',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80'
        ],
        amenities: ['Courtyard', 'Heritage Architecture', 'Central AC', 'Modular Kitchen', 'Parking', 'Garden'],
        lat: 13.0358, lng: 80.2539,
        listedBy: agent3.id
      },

      // === HYDERABAD === (2 properties)
      {
        title: 'Smart 2BHK in HITEC City',
        description: 'A technology-forward 2-bedroom apartment in Hyderabad\'s IT hub. Fully smart home enabled with Alexa integration, automated lighting, and app-controlled door locks. Compact and efficient layout with a study nook, modular kitchen, and a wide south-facing balcony. Complex has a beautiful infinity pool, yoga deck, and 24/7 co-working lounge.',
        address: 'Tower B, Lodha Bellezza, HITEC City',
        city: 'Hyderabad',
        price: 7800000,
        bedrooms: 2,
        bathrooms: 2,
        area: 1150,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80'
        ],
        amenities: ['Smart Home', 'Infinity Pool', 'Yoga Deck', 'Co-working Space', 'Gym', 'EV Charging', 'Concierge'],
        lat: 17.4435, lng: 78.3772,
        listedBy: agent1.id
      },
      {
        title: 'Grand Villa in Jubilee Hills',
        description: 'An opulent 5-bedroom villa on the prestigious Road No. 36 in Jubilee Hills. Designed by a renowned architect, this property features double-height lobby with crystal chandelier, marble staircase, temperature-controlled wine room, home cinema with Dolby Atmos, and a rooftop infinity pool overlooking the Hyderabad skyline. Landscaped gardens with waterfalls.',
        address: '36 Road No. 36, Jubilee Hills',
        city: 'Hyderabad',
        price: 65000000,
        bedrooms: 5,
        bathrooms: 6,
        area: 7200,
        propertyType: 'Villa',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80'
        ],
        amenities: ['Infinity Pool', 'Home Cinema', 'Wine Room', 'Waterfall Garden', 'Gym', 'Smart Home', 'Helipad', 'Elevator'],
        lat: 17.4311, lng: 78.4065,
        listedBy: admin.id
      },

      // === KOLKATA === (1 property)
      {
        title: 'Riverside Flat with Howrah Bridge View',
        description: 'A unique 3-bedroom apartment on the top floor of a heritage-converted building along the Hooghly River. Features a massive open terrace with unobstructed views of the Howrah Bridge, exposed brick accent walls, polished concrete floors, and a designer kitchen. Located in the vibrant Strand Road area with easy access to Park Street entertainment.',
        address: '12 Strand Road, Fairlie Place',
        city: 'Kolkata',
        price: 8500000,
        bedrooms: 3,
        bathrooms: 2,
        area: 1600,
        propertyType: 'Flat',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
          'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80'
        ],
        amenities: ['River View', 'Terrace', 'Heritage Building', 'Lift', 'Security', 'Generator'],
        lat: 22.5646, lng: 88.3443,
        listedBy: agent2.id
      },

      // === GOA === (1 property)
      {
        title: 'Portuguese Villa in Anjuna',
        description: 'A stunning Portuguese-colonial villa in Anjuna, lovingly restored with authentic tiles, wooden shutters, and a wrap-around veranda. Set in a lush tropical garden with swaying coconut palms and a private pool. 3 bedrooms, each with en-suite bath and ocean breezes. Just 500m from Anjuna Beach. Perfect as a holiday home or boutique rental investment.',
        address: 'Casa Solitude, Anjuna-Mapusa Road',
        city: 'Goa',
        price: 18000000,
        bedrooms: 3,
        bathrooms: 3,
        area: 2800,
        propertyType: 'Villa',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
          'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80'
        ],
        amenities: ['Private Pool', 'Beach Proximity', 'Tropical Garden', 'Veranda', 'Portuguese Architecture', 'Parking'],
        lat: 15.5801, lng: 73.7435,
        listedBy: agent3.id
      },

      // === JAIPUR === (1 property)
      {
        title: 'Haveli Mansion in Jaipur Old City',
        description: 'A meticulously restored royal haveli in the historic walled city of Jaipur. This 5-bedroom mansion features stunning frescoes, jharokha windows, a central courtyard with marble fountain, rooftop terrace with Hawa Mahal views, and hand-painted ceilings. Modern additions include a luxury spa bathroom, modular kitchen, and central cooling. Perfect as a heritage hotel or family estate.',
        address: 'Haldiyon Ka Rasta, Near Hawa Mahal',
        city: 'Jaipur',
        price: 55000000,
        bedrooms: 5,
        bathrooms: 5,
        area: 6000,
        propertyType: 'House',
        status: 'Available',
        imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
        images: [
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
          'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80'
        ],
        amenities: ['Heritage Architecture', 'Courtyard', 'Rooftop Terrace', 'Fountain', 'Spa', 'Central Cooling', 'Parking'],
        lat: 26.9264, lng: 75.8236,
        listedBy: admin.id
      }
    ];

    await Property.bulkCreate(properties);
    console.log(`\n${properties.length} sample properties created across ${[...new Set(properties.map(p => p.city))].length} cities.`);

    console.log('\n✅ Seed completed successfully!');
    console.log('\n📋 Login credentials:');
    console.log('  Admin:  admin@realestate.com / Admin@123');
    console.log('  Agent:  priya@realestate.com / Agent@123');
    console.log('  Agent:  arjun@realestate.com / Agent@123');
    console.log('  Agent:  sneha@realestate.com / Agent@123');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
