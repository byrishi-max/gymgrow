import React from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

const Blog = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <section className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center mb-8">Marketing Insights</h1>
          <p className="text-center text-muted-foreground">Expert tips and industry insights for gym owners</p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;