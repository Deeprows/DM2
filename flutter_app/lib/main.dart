import 'package:flutter/material.dart';
import 'models/product.dart';

void main() {
  runApp(const DiasporaMallApp());
}

class DiasporaMallApp extends StatelessWidget {
  const DiasporaMallApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Diaspora Mall',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF06281E),
          primary: const Color(0xFF06281E),
          secondary: const Color(0xFFF68B1E), // Jumia energetic accent
          surface: const Color(0xFFF4F4F6),
        ),
        scaffoldBackgroundColor: const Color(0xFFF1F1F2),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF06281E),
          foregroundColor: Colors.white,
          elevation: 0,
        ),
      ),
      home: const MainNavigationScreen(),
    );
  }
}

class MainNavigationScreen extends StatefulWidget {
  const MainNavigationScreen({super.key});

  @override
  State<MainNavigationScreen> createState() => _MainNavigationScreenState();
}

class _MainNavigationScreenState extends State<MainNavigationScreen> {
  int _currentIndex = 0;

  // Global sample products representing all users' listings
  final List<Product> _allProducts = [
    Product(
      id: 'prod-01',
      title: 'Authentic Asante Bonwire Handwoven Kente Stole',
      category: 'Traditional',
      price: 185,
      originalPrice: 230,
      discountPercent: 20,
      imageUrl: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=500',
      sellerId: 'user-kwame',
      sellerName: 'Kwame Mensah',
      sellerCity: 'Kumasi',
      sellerCountry: 'Ghana',
      isVerifiedHub: true,
      rating: 4.9,
      reviewsCount: 42,
      stockLeft: 8,
    ),
    Product(
      id: 'prod-02',
      title: 'Ethiopian Single-Origin Yirgacheffe Coffee (1kg)',
      category: 'Supermarket',
      price: 38,
      originalPrice: 48,
      discountPercent: 21,
      imageUrl: 'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=500',
      sellerId: 'user-selam',
      sellerName: 'Selam Organic Highlands',
      sellerCity: 'Addis Ababa',
      sellerCountry: 'Ethiopia',
      isVerifiedHub: true,
      rating: 5.0,
      reviewsCount: 128,
      stockLeft: 25,
    ),
    Product(
      id: 'prod-03',
      title: 'Adire Indigo Hand-Dyed Flax Linen Trench Coat',
      category: 'Fashion',
      price: 245,
      originalPrice: 310,
      discountPercent: 21,
      imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500',
      sellerId: 'user-kwame',
      sellerName: 'Kwame Mensah',
      sellerCity: 'Lagos',
      sellerCountry: 'Nigeria',
      isVerifiedHub: true,
      rating: 4.8,
      reviewsCount: 31,
      stockLeft: 4,
    ),
    Product(
      id: 'prod-04',
      title: 'Raw Ugandan Nilotica Virgin Shea Butter (500ml)',
      category: 'Beauty',
      price: 32,
      originalPrice: 42,
      discountPercent: 24,
      imageUrl: 'https://images.unsplash.com/photo-1608248597359-00f7498c4749?w=500',
      sellerId: 'user-amina',
      sellerName: 'Amina Botanicals',
      sellerCity: 'Nairobi',
      sellerCountry: 'Kenya',
      isVerifiedHub: true,
      rating: 4.9,
      reviewsCount: 88,
      stockLeft: 45,
    ),
    Product(
      id: 'prod-05',
      title: 'Moroccan Full-Grain Vegetable Tanned Duffle Bag',
      category: 'Fashion',
      price: 320,
      originalPrice: 390,
      discountPercent: 18,
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
      sellerId: 'user-tariq',
      sellerName: 'Atlas Heritage Leather',
      sellerCity: 'Marrakech',
      sellerCountry: 'Morocco',
      isVerifiedHub: true,
      rating: 4.7,
      reviewsCount: 19,
      stockLeft: 6,
    ),
    Product(
      id: 'prod-06',
      title: 'Off-Grid Portable Solar Power Station (1024Wh)',
      category: 'Tech & Phones',
      price: 549,
      originalPrice: 650,
      discountPercent: 15,
      imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500',
      sellerId: 'user-kwame',
      sellerName: 'Kwame Mensah',
      sellerCity: 'Lagos',
      sellerCountry: 'Nigeria',
      isVerifiedHub: true,
      rating: 4.9,
      reviewsCount: 45,
      stockLeft: 14,
    ),
  ];

  // User's cart
  final List<Product> _cart = [];

  void _addToCart(Product product) {
    setState(() {
      _cart.add(product);
    });
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Added "${product.title}" to Cart!'),
        backgroundColor: const Color(0xFF06281E),
        duration: const Duration(seconds: 2),
      ),
    );
  }

  void _addNewProduct(Product product) {
    setState(() {
      _allProducts.insert(0, product);
    });
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Your new product was published to General Market & Profile!'),
        backgroundColor: Color(0xFF059669),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final screens = [
      GeneralMarketScreen(
        products: _allProducts,
        onAddToCart: _addToCart,
      ),
      CategoriesScreen(
        products: _allProducts,
        onAddToCart: _addToCart,
      ),
      AddListingScreen(
        onPublish: _addNewProduct,
      ),
      CartScreen(
        cartItems: _cart,
        onRemove: (product) {
          setState(() {
            _cart.remove(product);
          });
        },
      ),
      UserProfileScreen(
        userId: 'user-kwame',
        userName: 'Kwame Mensah',
        userCity: 'London / Accra',
        allProducts: _allProducts,
        onAddToCart: _addToCart,
      ),
    ];

    return Scaffold(
      body: screens[_currentIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: _currentIndex,
        onDestinationSelected: (index) {
          setState(() {
            _currentIndex = index;
          });
        },
        backgroundColor: Colors.white,
        indicatorColor: const Color(0xFF06281E).withOpacity(0.15),
        destinations: [
          const NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home, color: Color(0xFF06281E)),
            label: 'Home',
          ),
          const NavigationDestination(
            icon: Icon(Icons.category_outlined),
            selectedIcon: Icon(Icons.category, color: Color(0xFF06281E)),
            label: 'Categories',
          ),
          const NavigationDestination(
            icon: Icon(Icons.add_circle_outline, color: Color(0xFFF68B1E)),
            selectedIcon: Icon(Icons.add_circle, color: Color(0xFFF68B1E)),
            label: 'Sell',
          ),
          NavigationDestination(
            icon: Badge(
              label: Text('${_cart.length}'),
              isLabelVisible: _cart.isNotEmpty,
              child: const Icon(Icons.shopping_cart_outlined),
            ),
            selectedIcon: Badge(
              label: Text('${_cart.length}'),
              isLabelVisible: _cart.isNotEmpty,
              child: const Icon(Icons.shopping_cart, color: Color(0xFF06281E)),
            ),
            label: 'Cart',
          ),
          const NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person, color: Color(0xFF06281E)),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

// -------------------------------------------------------------
// SCREEN 1: GENERAL MARKET (JUMIA STYLE HIGH DENSITY + PREFERENCE)
// -------------------------------------------------------------
class GeneralMarketScreen extends StatefulWidget {
  final List<Product> products;
  final Function(Product) onAddToCart;

  const GeneralMarketScreen({
    super.key,
    required this.products,
    required this.onAddToCart,
  });

  @override
  State<GeneralMarketScreen> createState() => _GeneralMarketScreenState();
}

class _GeneralMarketScreenState extends State<GeneralMarketScreen> {
  String _selectedPreference = 'All';
  late List<Product> _displayProducts;

  final List<String> _preferences = [
    'All',
    'Random Discovery',
    'Flash Sales',
    'Supermarket',
    'Fashion',
    'Tech & Phones',
    'Beauty',
    'Under \$50',
    'Verified Hubs',
  ];

  @override
  void initState() {
    super.initState();
    _displayProducts = List.from(widget.products);
  }

  void _applyPreference(String pref) {
    setState(() {
      _selectedPreference = pref;
      if (pref == 'All') {
        _displayProducts = List.from(widget.products);
      } else if (pref == 'Random Discovery') {
        _displayProducts = List.from(widget.products)..shuffle();
      } else if (pref == 'Under \$50') {
        _displayProducts = widget.products.where((p) => p.price <= 50).toList();
      } else if (pref == 'Flash Sales') {
        _displayProducts = widget.products.where((p) => p.discountPercent >= 20).toList();
      } else if (pref == 'Verified Hubs') {
        _displayProducts = widget.products.where((p) => p.isVerifiedHub).toList();
      } else {
        _displayProducts = widget.products.where((p) => p.category == pref).toList();
      }
    });
  }

  void _shuffleProducts() {
    setState(() {
      _displayProducts = List.from(_displayProducts)..shuffle();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: PreferredSize(
        preferredSize: const Size.fromHeight(65),
        child: AppBar(
          backgroundColor: const Color(0xFF06281E),
          title: Container(
            height: 42,
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(8),
            ),
            child: TextField(
              decoration: InputDecoration(
                hintText: 'Search products, brands and categories...',
                hintStyle: TextStyle(fontSize: 12, color: Colors.grey[500]),
                prefixIcon: const Icon(Icons.search, color: Colors.grey, size: 20),
                suffixIcon: Container(
                  margin: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    color: const Color(0xFFF68B1E),
                    borderRadius: BorderRadius.circular(6),
                  ),
                  child: const Icon(Icons.arrow_forward, color: Colors.white, size: 16),
                ),
                border: InputBorder.none,
                contentPadding: const EdgeInsets.symmetric(vertical: 10),
              ),
            ),
          ),
          actions: [
            IconButton(
              icon: const Icon(Icons.shuffle, color: Colors.amber),
              tooltip: 'Shuffle listings randomly',
              onPressed: _shuffleProducts,
            ),
          ],
        ),
      ),
      body: CustomScrollView(
        slivers: [
          // Jumia Category Icon Strip
          SliverToBoxAdapter(
            child: Container(
              color: Colors.white,
              padding: const EdgeInsets.symmetric(vertical: 12),
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 10),
                child: Row(
                  children: [
                    _buildCategoryCircle('Official Stores', Icons.verified, Colors.purple),
                    _buildCategoryCircle('Supermarket', Icons.shopping_basket, Colors.green),
                    _buildCategoryCircle('Fashion', Icons.checkroom, Colors.pink),
                    _buildCategoryCircle('Phones & Tech', Icons.phone_android, Colors.blue),
                    _buildCategoryCircle('Flash Sales', Icons.flash_on, const Color(0xFFF68B1E)),
                    _buildCategoryCircle('Beauty', Icons.spa, Colors.teal),
                    _buildCategoryCircle('Home', Icons.chair, Colors.brown),
                  ],
                ),
              ),
            ),
          ),

          // Jumia Style Promotional Banner
          SliverToBoxAdapter(
            child: Container(
              margin: const EdgeInsets.all(10),
              height: 125,
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(8),
                gradient: const LinearGradient(
                  colors: [Color(0xFF06281E), Color(0xFF0E382C)],
                ),
              ),
              padding: const EdgeInsets.all(16),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF68B1E),
                            borderRadius: BorderRadius.circular(4),
                          ),
                          child: const Text(
                            'DIASPORA EXPRESS',
                            style: TextStyle(color: Colors.white, fontSize: 9, fontWeight: FontWeight.bold),
                          ),
                        ),
                        const SizedBox(height: 6),
                        const Text(
                          'Direct African Treasures',
                          style: TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                        ),
                        const Text(
                          'Quality inspected & escrow protected',
                          style: TextStyle(color: Colors.white70, fontSize: 11),
                        ),
                      ],
                    ),
                  ),
                  const Icon(Icons.local_shipping, size: 50, color: Color(0xFFF68B1E)),
                ],
              ),
            ),
          ),

          // User Preferences Filter Bar
          SliverToBoxAdapter(
            child: Container(
              padding: const EdgeInsets.symmetric(vertical: 8),
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 10),
                child: Row(
                  children: _preferences.map((pref) {
                    final isSelected = _selectedPreference == pref;
                    return Padding(
                      padding: const EdgeInsets.only(right: 6),
                      child: FilterChip(
                        label: Text(
                          pref,
                          style: TextStyle(
                            fontSize: 12,
                            fontWeight: isSelected ? FontWeight.bold : FontWeight.normal,
                            color: isSelected ? Colors.white : Colors.black87,
                          ),
                        ),
                        selected: isSelected,
                        selectedColor: const Color(0xFF06281E),
                        backgroundColor: Colors.white,
                        onSelected: (_) => _applyPreference(pref),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(6),
                          side: BorderSide(
                            color: isSelected ? const Color(0xFF06281E) : Colors.grey.shade300,
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                ),
              ),
            ),
          ),

          // Flash Sales Bar with Countdown Header
          SliverToBoxAdapter(
            child: Container(
              margin: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: const Color(0xFFE61601), // Jumia flash red
                borderRadius: const BorderRadius.vertical(top: Radius.circular(8)),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  const Row(
                    children: [
                      Icon(Icons.flash_on, color: Colors.amber, size: 18),
                      SizedBox(width: 4),
                      Text(
                        'Flash Sales | Top Deals',
                        style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 13),
                      ),
                    ],
                  ),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: Colors.black26,
                      borderRadius: BorderRadius.circular(4),
                    ),
                    child: const Text(
                      'Ends in 03h:24m:12s',
                      style: TextStyle(color: Colors.white, fontSize: 11, fontFamily: 'monospace'),
                    ),
                  ),
                ],
              ),
            ),
          ),

          // General Market Product Grid (2-Column Jumia Density)
          SliverPadding(
            padding: const EdgeInsets.symmetric(horizontal: 10),
            child: SliverGrid(
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 0.64,
                crossAxisSpacing: 8,
                mainAxisSpacing: 8,
              ),
              delegate: SliverChildBuilderDelegate(
                (context, index) {
                  final product = _displayProducts[index];
                  return _buildJumiaProductCard(product);
                },
                childCount: _displayProducts.length,
              ),
            ),
          ),

          const SliverToBoxAdapter(
            child: SizedBox(height: 30),
          ),
        ],
      ),
    );
  }

  Widget _buildCategoryCircle(String title, IconData icon, Color color) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 8),
      child: Column(
        children: [
          CircleAvatar(
            radius: 24,
            backgroundColor: color.withOpacity(0.12),
            child: Icon(icon, color: color, size: 22),
          ),
          const SizedBox(height: 4),
          Text(
            title,
            style: const TextStyle(fontSize: 10, fontWeight: FontWeight.w500),
          ),
        ],
      ),
    );
  }

  Widget _buildJumiaProductCard(Product product) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(6),
        border: Border.Border.all(color: Colors.grey.shade200),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Image + Discount Badge
          Expanded(
            flex: 6,
            child: Stack(
              children: [
                ClipRRect(
                  borderRadius: const BorderRadius.vertical(top: Radius.circular(6)),
                  child: Image.network(
                    product.imageUrl,
                    width: double.infinity,
                    height: double.infinity,
                    fit: BoxFit.cover,
                    errorBuilder: (_, __, ___) => Container(
                      color: Colors.grey.shade200,
                      child: const Center(child: Icon(Icons.image, color: Colors.grey)),
                    ),
                  ),
                ),
                if (product.discountPercent > 0)
                  Positioned(
                    top: 6,
                    left: 6,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 2),
                      decoration: BoxDecoration(
                        color: const Color(0xFFF68B1E),
                        borderRadius: BorderRadius.circular(3),
                      ),
                      child: Text(
                        '-${product.discountPercent}%',
                        style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.bold),
                      ),
                    ),
                  ),
                if (product.isVerifiedHub)
                  Positioned(
                    bottom: 6,
                    left: 6,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1.5),
                      decoration: BoxDecoration(
                        color: const Color(0xFF06281E).withOpacity(0.9),
                        borderRadius: BorderRadius.circular(3),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.shield, size: 10, color: Colors.amber),
                          SizedBox(width: 2),
                          Text(
                            'HUB VERIFIED',
                            style: TextStyle(color: Colors.white, fontSize: 8, fontWeight: FontWeight.bold),
                          ),
                        ],
                      ),
                    ),
                  ),
              ],
            ),
          ),

          // Content
          Expanded(
            flex: 5,
            child: Padding(
              padding: const EdgeInsets.all(8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        product.title,
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w500, height: 1.2),
                      ),
                      const SizedBox(height: 3),
                      Row(
                        children: [
                          Text(
                            '\$${product.price.toStringAsFixed(0)}',
                            style: const TextStyle(fontSize: 14, fontWeight: FontWeight.bold, color: Colors.black),
                          ),
                          const SizedBox(width: 4),
                          Text(
                            '\$${product.originalPrice.toStringAsFixed(0)}',
                            style: TextStyle(
                              fontSize: 11,
                              decoration: TextDecoration.lineThrough,
                              color: Colors.grey.shade500,
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),

                  // Stock left + Add button
                  Row(
                    mainAxisAlignment: MainAxisAlignment.between,
                    children: [
                      Text(
                        '${product.stockLeft} items left',
                        style: TextStyle(fontSize: 9, color: Colors.red.shade700, fontWeight: FontWeight.w600),
                      ),
                      SizedBox(
                        height: 28,
                        child: ElevatedButton(
                          onPressed: () => widget.onAddToCart(product),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFFF68B1E),
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(horizontal: 8),
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                          ),
                          child: const Text('ADD', style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold)),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

// -------------------------------------------------------------
// SCREEN 2: CATEGORIES SCREEN
// -------------------------------------------------------------
class CategoriesScreen extends StatelessWidget {
  final List<Product> products;
  final Function(Product) onAddToCart;

  const CategoriesScreen({
    super.key,
    required this.products,
    required this.onAddToCart,
  });

  @override
  Widget build(BuildContext context) {
    final categories = [
      {'name': 'Supermarket & Groceries', 'icon': Icons.apple, 'count': 420},
      {'name': 'Fashion & Traditional', 'icon': Icons.checkroom, 'count': 680},
      {'name': 'Phones & Electronics', 'icon': Icons.phone_android, 'count': 230},
      {'name': 'Beauty & Skincare', 'icon': Icons.spa, 'count': 290},
      {'name': 'Home & Furniture', 'icon': Icons.chair, 'count': 195},
      {'name': 'Art & Artifacts', 'icon': Icons.palette, 'count': 140},
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('All Categories'),
      ),
      body: ListView.separated(
        padding: const EdgeInsets.all(12),
        itemCount: categories.length,
        separatorBuilder: (_, __) => const Divider(height: 1),
        itemBuilder: (context, index) {
          final cat = categories[index];
          return ListTile(
            leading: CircleAvatar(
              backgroundColor: const Color(0xFF06281E).withOpacity(0.1),
              child: Icon(cat['icon'] as IconData, color: const Color(0xFF06281E)),
            ),
            title: Text(cat['name'] as String, style: const TextStyle(fontWeight: FontWeight.w600)),
            subtitle: Text('${cat['count']} items available'),
            trailing: const Icon(Icons.arrow_forward_ios, size: 14),
            onTap: () {},
          );
        },
      ),
    );
  }
}

// -------------------------------------------------------------
// SCREEN 3: ADD NEW LISTING SCREEN
// -------------------------------------------------------------
class AddListingScreen extends StatefulWidget {
  final Function(Product) onPublish;

  const AddListingScreen({super.key, required this.onPublish});

  @override
  State<AddListingScreen> createState() => _AddListingScreenState();
}

class _AddListingScreenState extends State<AddListingScreen> {
  final _titleController = TextEditingController();
  final _priceController = TextEditingController();
  String _category = 'Fashion';

  void _submit() {
    if (_titleController.text.trim().isEmpty || _priceController.text.trim().isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please enter product title and price')),
      );
      return;
    }

    final price = double.tryParse(_priceController.text) ?? 50.0;
    final newProduct = Product(
      id: 'prod-${DateTime.now().millisecondsSinceEpoch}',
      title: _titleController.text.trim(),
      category: _category,
      price: price,
      originalPrice: price * 1.25,
      discountPercent: 20,
      imageUrl: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=500',
      sellerId: 'user-kwame',
      sellerName: 'Kwame Mensah',
      sellerCity: 'Kumasi',
      sellerCountry: 'Ghana',
      isVerifiedHub: true,
      rating: 5.0,
      reviewsCount: 1,
      stockLeft: 10,
    );

    widget.onPublish(newProduct);
    _titleController.clear();
    _priceController.clear();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Post a New Listing'),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Publish to Diaspora Mall General Market',
              style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold),
            ),
            const Text(
              'Your listing will be visible on your profile and randomized in the general market.',
              style: TextStyle(fontSize: 12, color: Colors.grey),
            ),
            const SizedBox(height: 20),
            TextField(
              controller: _titleController,
              decoration: const InputDecoration(
                labelText: 'Product Title *',
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 16),
            TextField(
              controller: _priceController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: 'Price (USD) *',
                border: OutlineInputBorder(),
                prefixText: '\$ ',
              ),
            ),
            const SizedBox(height: 16),
            DropdownButtonFormField<String>(
              value: _category,
              decoration: const InputDecoration(
                labelText: 'Category *',
                border: OutlineInputBorder(),
              ),
              items: ['Fashion', 'Traditional', 'Supermarket', 'Beauty', 'Tech & Phones']
                  .map((c) => DropdownMenuItem(value: c, child: Text(c)))
                  .toList(),
              onChanged: (val) {
                if (val != null) setState(() => _category = val);
              },
            ),
            const SizedBox(height: 24),
            SizedBox(
              width: double.infinity,
              height: 48,
              child: ElevatedButton(
                onPressed: _submit,
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF06281E),
                  foregroundColor: Colors.white,
                ),
                child: const Text('PUBLISH LISTING', style: TextStyle(fontWeight: FontWeight.bold)),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// -------------------------------------------------------------
// SCREEN 4: CART SCREEN
// -------------------------------------------------------------
class CartScreen extends StatelessWidget {
  final List<Product> cartItems;
  final Function(Product) onRemove;

  const CartScreen({super.key, required this.cartItems, required this.onRemove});

  @override
  Widget build(BuildContext context) {
    final total = cartItems.fold<double>(0, (sum, item) => sum + item.price);

    return Scaffold(
      appBar: AppBar(title: Text('My Cart (${cartItems.length})')),
      body: cartItems.isEmpty
          ? const Center(child: Text('Your shopping cart is empty.'))
          : Column(
              children: [
                Expanded(
                  child: ListView.builder(
                    itemCount: cartItems.length,
                    itemBuilder: (context, index) {
                      final item = cartItems[index];
                      return ListTile(
                        leading: Image.network(item.imageUrl, width: 50, height: 50, fit: BoxFit.cover),
                        title: Text(item.title, maxLines: 1),
                        subtitle: Text('\$${item.price.toStringAsFixed(0)} · Seller: ${item.sellerName}'),
                        trailing: IconButton(
                          icon: const Icon(Icons.delete_outline, color: Colors.red),
                          onPressed: () => onRemove(item),
                        ),
                      );
                    },
                  ),
                ),
                Container(
                  padding: const EdgeInsets.all(16),
                  color: Colors.white,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.between,
                    children: [
                      Text('Total: \$${total.toStringAsFixed(0)}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                      ElevatedButton(
                        onPressed: () {
                          ScaffoldMessenger.of(context).showSnackBar(
                            const SnackBar(content: Text('Proceeding to Escrow Checkout...')),
                          );
                        },
                        style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFF68B1E), foregroundColor: Colors.white),
                        child: const Text('CHECKOUT'),
                      ),
                    ],
                  ),
                ),
              ],
            ),
    );
  }
}

// -------------------------------------------------------------
// SCREEN 5: USER PROFILE WITH USER'S LISTINGS
// -------------------------------------------------------------
class UserProfileScreen extends StatelessWidget {
  final String userId;
  final String userName;
  final String userCity;
  final List<Product> allProducts;
  final Function(Product) onAddToCart;

  const UserProfileScreen({
    super.key,
    required this.userId,
    required this.userName,
    required this.userCity,
    required this.allProducts,
    required this.onAddToCart,
  });

  @override
  Widget build(BuildContext context) {
    // Filter listings belonging to this specific user profile
    final userListings = allProducts.where((p) => p.sellerId == userId).toList();

    return Scaffold(
      appBar: AppBar(
        title: const Text('My Profile & Storefront'),
      ),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // User Profile Banner
            Container(
              color: Colors.white,
              padding: const EdgeInsets.all(20),
              child: Row(
                children: [
                  const CircleAvatar(
                    radius: 32,
                    backgroundColor: Color(0xFF06281E),
                    child: Text('KM', style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.bold)),
                  ),
                  const SizedBox(width: 16),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Text(userName, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                            const SizedBox(width: 4),
                            const Icon(Icons.verified, color: Color(0xFF059669), size: 16),
                          ],
                        ),
                        Text(userCity, style: TextStyle(color: Colors.grey.shade600, fontSize: 12)),
                        const SizedBox(height: 4),
                        Text(
                          '${userListings.length} Active Listings in Market',
                          style: const TextStyle(color: Color(0xFFF68B1E), fontWeight: FontWeight.bold, fontSize: 12),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 10),

            // User's Listings Header
            Container(
              color: Colors.white,
              padding: const EdgeInsets.all(12),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.between,
                children: [
                  Text('Listings by $userName (${userListings.length})', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                  const Text('Manage', style: TextStyle(color: Color(0xFF06281E), fontWeight: FontWeight.bold, fontSize: 12)),
                ],
              ),
            ),

            // User's Listings Grid
            Padding(
              padding: const EdgeInsets.all(10),
              child: GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                itemCount: userListings.length,
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  childAspectRatio: 0.72,
                  crossAxisSpacing: 8,
                  mainAxisSpacing: 8,
                ),
                itemBuilder: (context, index) {
                  final p = userListings[index];
                  return Container(
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.Border.all(color: Colors.grey.shade200),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: ClipRRect(
                            borderRadius: const BorderRadius.vertical(top: Radius.circular(6)),
                            child: Image.network(p.imageUrl, width: double.infinity, fit: BoxFit.cover),
                          ),
                        ),
                        Padding(
                          padding: const EdgeInsets.all(8),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(p.title, maxLines: 1, overflow: TextOverflow.ellipsis, style: const TextStyle(fontWeight: FontWeight.w500)),
                              Text('\$${p.price.toStringAsFixed(0)}', style: const TextStyle(fontWeight: FontWeight.bold)),
                              Text('Stock: ${p.stockLeft}', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
