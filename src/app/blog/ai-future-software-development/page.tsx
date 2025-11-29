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
            <span className="text-foreground">AI & Machine Learning</span>
          </div>
        </nav>

        <article className="prose prose-lg max-w-none">
          <h1 className="text-4xl font-bold mb-6">The Future of AI in Software Development</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <span>By Geoffrey Mutisya</span>
            <span>•</span>
            <span>November 15, 2025</span>
            <span>•</span>
            <span>8 min read</span>
          </div>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Exploring how artificial intelligence is revolutionizing coding practices, debugging, and software architecture in 2024.
          </p>

          <p>
            Artificial intelligence is no longer a futuristic concept—it's actively transforming how we build software. From automated code generation to intelligent debugging, AI tools are becoming essential in every developer's toolkit.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4">AI-Powered Code Generation</h2>
          <p>
            Tools like GitHub Copilot and Amazon CodeWhisperer are changing how developers write code. These AI assistants can:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Generate boilerplate code instantly</li>
            <li>Suggest optimizations in real-time</li>
            <li>Help with complex algorithm implementation</li>
            <li>Provide context-aware code completions</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">Intelligent Debugging and Testing</h2>
          <p>
            AI is revolutionizing how we find and fix bugs:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Automated test case generation</li>
            <li>Predictive error detection</li>
            <li>Performance optimization suggestions</li>
            <li>Security vulnerability scanning</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4">The Human Touch Still Matters</h2>
          <p>
            While AI tools are powerful, they complement rather than replace human developers. The best results come from collaboration between human intuition and AI capabilities.
          </p>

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