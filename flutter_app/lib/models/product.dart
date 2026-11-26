class Product {
  final String id;
  final String title;
  final String category;
  final double price;
  final double originalPrice;
  final int discountPercent;
  final String imageUrl;
  final String sellerId;
  final String sellerName;
  final String sellerCity;
  final String sellerCountry;
  final bool isVerifiedHub;
  final double rating;
  final int reviewsCount;
  final int stockLeft;
  final String condition;

  Product({
    required this.id,
    required this.title,
    required this.category,
    required this.price,
    required this.originalPrice,
    required this.discountPercent,
    required this.imageUrl,
    required this.sellerId,
    required this.sellerName,
    required this.sellerCity,
    required this.sellerCountry,
    this.isVerifiedHub = true,
    this.rating = 4.9,
    this.reviewsCount = 42,
    this.stockLeft = 12,
    this.condition = 'Brand New',
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      category: json['category'] ?? '',
      price: (json['price'] as num?)?.toDouble() ?? 0.0,
      originalPrice: (json['originalPrice'] as num?)?.toDouble() ?? 0.0,
      discountPercent: json['discountPercent'] ?? 0,
      imageUrl: json['imageUrl'] ?? '',
      sellerId: json['sellerId'] ?? '',
      sellerName: json['sellerName'] ?? '',
      sellerCity: json['sellerCity'] ?? '',
      sellerCountry: json['sellerCountry'] ?? '',
      isVerifiedHub: json['isVerifiedHub'] ?? true,
      rating: (json['rating'] as num?)?.toDouble() ?? 4.9,
      reviewsCount: json['reviewsCount'] ?? 0,
      stockLeft: json['stockLeft'] ?? 10,
      condition: json['condition'] ?? 'Brand New',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'category': category,
      'price': price,
      'originalPrice': originalPrice,
      'discountPercent': discountPercent,
      'imageUrl': imageUrl,
      'sellerId': sellerId,
      'sellerName': sellerName,
      'sellerCity': sellerCity,
      'sellerCountry': sellerCountry,
      'isVerifiedHub': isVerifiedHub,
      'rating': rating,
      'reviewsCount': reviewsCount,
      'stockLeft': stockLeft,
      'condition': condition,
    };
  }
}
