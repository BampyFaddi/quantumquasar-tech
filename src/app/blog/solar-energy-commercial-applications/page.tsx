import Link from 'next/link';

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition">Home</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-foreground transition">Blog</Link>
            <span>›</span>
            <span className="text-foreground">Energy</span>
          </div>
        </nav>

        <article className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold mb-6">Commercial Solar Solutions: ROI and Implementation</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <span>By Sarah Mwende</span>
            <span>•</span>
            <span>November 5, 2025</span>
            <span>•</span>
            <span>7 min read</span>
          </div>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Comprehensive guide to solar energy implementation for businesses, including cost analysis and ROI calculations.
          </p>

          <p>
            Commercial solar installations offer significant cost savings and environmental benefits. Understanding the implementation process is key to maximizing returns.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">Cost-Benefit Analysis</h2>
          <p>
            Key factors to consider:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Initial installation costs vs long-term savings</li>
            <li>Government incentives and tax credits</li>
            <li>Energy consumption patterns</li>
            <li>Roof suitability and space requirements</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Implementation Timeline</h2>
          <p>
            Typical commercial solar project timeline:
          </p>
          <ol className="list-decimal list-inside space-y-2 ml-4">
            <li>Site assessment (1-2 weeks)</li>
            <li>System design and permitting (4-6 weeks)</li>
            <li>Installation (2-4 weeks)</li>
            <li>Inspection and activation (1-2 weeks)</li>
          </ol>

          <h2 className="text-2xl font-bold mt-8 mb-4">Maintenance and Monitoring</h2>
          <p>
            Modern solar systems include:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Remote monitoring capabilities</li>
            <li>Predictive maintenance alerts</li>
            <li>Performance optimization</li>
            <li>25-year performance warranties</li>
          </ul>

          <div className="mt-12 text-center">
            <Link 
              href="/blog"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition text-lg"
            >
              ← Back to Blog
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}