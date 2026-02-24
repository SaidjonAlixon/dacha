import { Link } from 'react-router-dom';
import { ChevronRight, Clock, User } from 'lucide-react';
import { blogPosts } from '@/data/mockData';

export function Blog() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="section-padding">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-montserrat font-bold text-3xl lg:text-4xl text-foreground mb-2">
                Blog va maslahatlar
              </h2>
              <p className="text-muted-foreground">
                Dachada dam olish bo'yicha foydali maqolalar
              </p>
            </div>
            <Link 
              to="/blog" 
              className="hidden md:flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barcha maqolalar
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <article
                key={post.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-card card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime} daqiqa o'qish</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-montserrat font-semibold text-xl text-foreground mb-3 line-clamp-2 group-hover:text-mint transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>

                  {/* Read More */}
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium text-sm"
                  >
                    O'qishni davom etish
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Mobile View All Link */}
          <div className="mt-8 text-center md:hidden">
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-1 text-mint hover:text-mint-dark transition-colors font-medium"
            >
              Barcha maqolalar
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
