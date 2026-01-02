export default function BlogPage() {
    const blogPosts = [
        {
            id: 1,
            title: "5 Tips for Hiring the Perfect Maid in Pakistan",
            date: "December 10, 2024",
            author: "OneClick Team",
            excerpt: "Finding a reliable maid can be challenging. Here are our top tips to help you make the right choice for your home...",
            category: "Home Services"
        },
        {
            id: 2,
            title: "How to Choose a Professional Cook for Your Family",
            date: "December 8, 2024",
            author: "Chef Recommendations",
            excerpt: "A good cook can transform your daily meals. Learn what to look for when hiring a professional cook for your household...",
            category: "Food & Cooking"
        },
        {
            id: 3,
            title: "The Benefits of Hiring a Personal Driver",
            date: "December 5, 2024",
            author: "Safety First",
            excerpt: "Discover how a personal driver can improve your daily commute, save time, and enhance your family's safety...",
            category: "Transportation"
        },
        {
            id: 4,
            title: "Finding the Right Tutor for Your Child's Success",
            date: "December 3, 2024",
            author: "Education Experts",
            excerpt: "Quality education starts with the right guidance. Here's how to find a tutor who can help your child excel academically...",
            category: "Education"
        },
        {
            id: 5,
            title: "Home Cleaning Tips from Professional Maids",
            date: "December 1, 2024",
            author: "Cleaning Professionals",
            excerpt: "Learn insider tips and tricks from experienced maids to keep your home spotless and organized year-round...",
            category: "Home Services"
        },
        {
            id: 6,
            title: "The Rise of On-Demand Services in Pakistan",
            date: "November 28, 2024",
            author: "Industry Insights",
            excerpt: "Explore how technology is transforming the service industry in Pakistan and making life easier for millions...",
            category: "Technology"
        }
    ];

    return (
        <div>
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">OneClick Blog</h1>
                    <p className="text-xl md:text-2xl opacity-90">
                        Tips, Insights, and Stories from the Service Industry
                    </p>
                </div>
            </div>

            {/* Blog Posts Grid */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <article key={post.id} className="card hover:shadow-lg transition-shadow">
                            <div className="mb-4">
                                <span className="inline-block bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-sm font-semibold">
                                    {post.category}
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold mb-3 text-gray-800 hover:text-indigo-600 transition-colors">
                                {post.title}
                            </h2>
                            <div className="flex items-center text-sm text-gray-500 mb-4">
                                <span>{post.date}</span>
                                <span className="mx-2">•</span>
                                <span>{post.author}</span>
                            </div>
                            <p className="text-gray-600 mb-4 leading-relaxed">{post.excerpt}</p>
                            <button className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
                                Read More →
                            </button>
                        </article>
                    ))}
                </div>

                {/* Newsletter Subscription */}
                <div className="mt-16 bg-indigo-600 text-white rounded-lg p-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
                    <p className="text-lg mb-6 opacity-90">
                        Get the latest tips, insights, and updates delivered to your inbox
                    </p>
                    <div className="max-w-md mx-auto flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 rounded-lg text-gray-800"
                        />
                        <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
