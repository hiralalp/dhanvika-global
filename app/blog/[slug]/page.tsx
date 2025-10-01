// app/blog/[slug]/page.tsx
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense } from 'react';
import { WP_API_URL } from '@/lib/config';
import { WPPost } from '@/lib/type';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BlogPostSkeleton } from '@/components/ui/loading';
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Share2, 
  Facebook, 
  Twitter, 
  Linkedin,
  Mail,
  Printer
} from 'lucide-react';

export const revalidate = 60;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const res = await fetch(`${WP_API_URL}/posts?per_page=100`);
  const posts: WPPost[] = await res.json();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const res = await fetch(
    `${WP_API_URL}/posts?slug=${params.slug}&_embed`
  );
  const [post]: WPPost[] = await res.json();
  return {
    title: post.title.rendered.replace(/<[^>]+>/g, ''),
    description: post.excerpt.rendered.replace(/<[^>]+>/g, ''),
    openGraph: {
      title: post.title.rendered,
      url: `https://dhanvikaglobal.com/blog/${params.slug}`,
      images: post._embedded?.['wp:featuredmedia']
        ? [{ url: post._embedded['wp:featuredmedia'][0].source_url }]
        : [],
    },
  };
}

async function PostContent({
  params,
}: {
  params: { slug: string };
}) {
  const res = await fetch(
    `${WP_API_URL}/posts?slug=${params.slug}&_embed`,
    { next: { revalidate } }
  );
  const [post]: WPPost[] = await res.json();
  
  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <p className="text-gray-600 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  const publishDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const readTime = Math.ceil(post.content.rendered.replace(/<[^>]+>/g, '').split(' ').length / 200);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-blue-600 hover:text-blue-700">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/blog" className="text-blue-600 hover:text-blue-700">Blog</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600 truncate max-w-xs">
              {post.title.rendered.replace(/<[^>]+>/g, '')}
            </span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <div className="bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <Link href="/blog">
                <Button variant="outline" className="mb-6">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Button>
              </Link>
            </div>

            <div className="mb-6">
              <Badge className="bg-blue-600 text-white mb-4">Industry News</Badge>
              <h1 
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />
              
              <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-6">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>{publishDate}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>{readTime} min read</span>
                </div>
              </div>
            </div>

            {/* Featured Image */}
            {featuredImage && (
              <div className="relative mb-8 rounded-lg overflow-hidden">
                <Image
                  src={featuredImage}
                  alt={post.title.rendered.replace(/<[^>]+>/g, '')}
                  width={800}
                  height={400}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-8">
                <Card className="border-0 shadow-lg">
                  <CardContent className="p-12">
                    <div 
                      className="prose prose-xl max-w-none prose-headings:text-gray-900 prose-headings:font-bold prose-h1:text-4xl prose-h1:font-bold prose-h2:text-3xl prose-h2:font-semibold prose-h3:text-2xl prose-h3:font-semibold prose-p:text-gray-700 prose-p:leading-relaxed prose-p:text-lg prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:text-gray-700 prose-li:text-lg prose-li:leading-relaxed prose-blockquote:border-l-blue-600 prose-blockquote:bg-blue-50 prose-blockquote:pl-6 prose-blockquote:py-4 prose-blockquote:rounded-r-lg prose-img:rounded-lg prose-img:shadow-md"
                      dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                    />
                  </CardContent>
                </Card>

                {/* Social Sharing */}
                <div className="mt-8">
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this article</h3>
                      <div className="flex flex-wrap gap-3">
                        <a 
                          href="https://www.facebook.com/people/Dhanvika-global/61579213742293/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm" className="flex items-center space-x-2">
                            <Facebook className="w-4 h-4" />
                            <span>Facebook</span>
                          </Button>
                        </a>
                        <a 
                          href="https://x.com/DhanvikaGlobal" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm" className="flex items-center space-x-2">
                            <Twitter className="w-4 h-4" />
                            <span>Twitter</span>
                          </Button>
                        </a>
                        <a 
                          href="https://in.linkedin.com/company/dhanvika-global" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm" className="flex items-center space-x-2">
                            <Linkedin className="w-4 h-4" />
                            <span>LinkedIn</span>
                          </Button>
                        </a>
                        <a 
                          href="https://www.instagram.com/dhanvikaglobal/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm" className="flex items-center space-x-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            <span>Instagram</span>
                          </Button>
                        </a>
                        <a 
                          href="https://www.reddit.com/user/Direct-Advice3031/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button variant="outline" size="sm" className="flex items-center space-x-2">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.587.545a1.25 1.25 0 0 1 1.249-1.25zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>
                            </svg>
                            <span>Reddit</span>
                          </Button>
                        </a>
                        <Button variant="outline" size="sm" className="flex items-center space-x-2">
                          <Mail className="w-4 h-4" />
                          <span>Email</span>
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center space-x-2">
                          <Printer className="w-4 h-4" />
                          <span>Print</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-4 order-first lg:order-last">
                <div className="sticky top-8 space-y-6">
                  {/* CTA Card */}
                  <Card className="border-0 shadow-md bg-gradient-to-br from-blue-900 to-blue-800 text-white">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold mb-3">Need Expert Advice?</h3>
                      <p className="text-blue-100 text-sm mb-4">
                        Our team of industry experts is ready to help with your metal requirements.
                      </p>
                      <div className="space-y-2">
                        <Link href="/contact" className="block">
                          <Button className="w-full bg-white text-blue-900 hover:bg-gray-100">
                            Contact Us
                          </Button>
                        </Link>
                        <Link href="/rfq" className="block">
                          <Button variant="outline" className="w-full border-white text-white hover:bg-white hover:text-blue-900">
                            Request Quote
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Related Articles Placeholder */}
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Articles</h3>
                      <div className="space-y-3">
                        <div className="text-sm text-gray-600">
                          More articles coming soon...
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Blog CTA */}
      <div className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore More Articles</h2>
          <p className="text-gray-600 mb-6">Discover more insights and industry updates</p>
          <Link href="/blog">
            <Button className="bg-blue-600 hover:bg-blue-700">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default async function PostPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<BlogPostSkeleton />}>
        <PostContent params={params} />
      </Suspense>
    </div>
  );
}
