export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  tags: string[];
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 'ai-future-software-development',
    title: 'The Future of AI in Software Development',
    excerpt: 'Exploring how artificial intelligence is revolutionizing coding practices, debugging, and software architecture in 2024.',
    content: `Artificial intelligence is no longer a futuristic concept—it's actively transforming how we build software. From automated code generation to intelligent debugging, AI tools are becoming essential in every developer's toolkit.

## AI-Powered Code Generation

Tools like GitHub Copilot and Amazon CodeWhisperer are changing how developers write code. These AI assistants can:
- Generate boilerplate code instantly
- Suggest optimizations in real-time
- Help with complex algorithm implementation
- Provide context-aware code completions

## Intelligent Debugging and Testing

AI is revolutionizing how we find and fix bugs:
- Automated test case generation
- Predictive error detection
- Performance optimization suggestions
- Security vulnerability scanning

## The Human Touch Still Matters

While AI tools are powerful, they complement rather than replace human developers. The best results come from collaboration between human intuition and AI capabilities.`,
    author: 'Geoffrey Mutisya',
    date: '2025-11-15',
    readTime: '8 min read',
    category: 'AI & Machine Learning',
    image: '/images/blog/ai-software-development.jpg',
    tags: ['AI', 'Software Development', 'Future Tech', 'Programming'],
    featured: true
  },
  {
    id: 'biometric-security-trends',
    title: 'Biometric Security: Trends and Implementation',
    excerpt: 'Latest advancements in biometric authentication systems and best practices for enterprise security implementation.',
    content: `Biometric security has evolved from fingerprint scanners to sophisticated multi-modal systems that combine various authentication methods.

## Multi-Factor Biometric Systems

Modern biometric systems now combine:
- Facial recognition with liveness detection
- Voice pattern analysis
- Behavioral biometrics (typing patterns, mouse movements)
- Palm vein recognition

## Enterprise Implementation Best Practices

When implementing biometric security:
1. Start with risk assessment
2. Choose appropriate biometric factors
3. Ensure privacy compliance (GDPR, CCPA)
4. Plan for fallback authentication methods
5. Conduct regular security audits

## Future Trends

- Continuous authentication
- Emotion recognition
- Blockchain-based biometric storage
- AI-powered threat detection`,
    author: 'David Kimani',
    date: '2025-11-10',
    readTime: '6 min read',
    category: 'Security',
    image: '/images/blog/biometric-security.jpg',
    tags: ['Security', 'Biometrics', 'Authentication', 'Enterprise'],
    featured: true
  },
  {
    id: 'solar-energy-commercial-applications',
    title: 'Commercial Solar Solutions: ROI and Implementation',
    excerpt: 'Comprehensive guide to solar energy implementation for businesses, including cost analysis and ROI calculations.',
    content: `Commercial solar installations offer significant cost savings and environmental benefits. Understanding the implementation process is key to maximizing returns.

## Cost-Benefit Analysis

Key factors to consider:
- Initial installation costs vs long-term savings
- Government incentives and tax credits
- Energy consumption patterns
- Roof suitability and space requirements

## Implementation Timeline

Typical commercial solar project timeline:
1. Site assessment (1-2 weeks)
2. System design and permitting (4-6 weeks)
3. Installation (2-4 weeks)
4. Inspection and activation (1-2 weeks)

## Maintenance and Monitoring

Modern solar systems include:
- Remote monitoring capabilities
- Predictive maintenance alerts
- Performance optimization
- 25-year performance warranties`,
    author: 'Sarah Mwende',
    date: '2025-11-05',
    readTime: '7 min read',
    category: 'Energy',
    image: '/images/blog/solar-commercial.jpg',
    tags: ['Solar Energy', 'Renewable', 'Commercial', 'Sustainability'],
    featured: false
  },
  {
    id: 'mobile-app-performance-optimization',
    title: 'Mobile App Performance: Optimization Strategies',
    excerpt: 'Advanced techniques for optimizing mobile app performance, reducing load times, and improving user experience.',
    content: `Mobile app performance directly impacts user retention and satisfaction. Here are proven optimization strategies:

## Code Optimization

- Implement lazy loading for images and data
- Minimize main thread blocking operations
- Use efficient data structures and algorithms
- Optimize network requests with caching

## Memory Management

- Monitor memory leaks regularly
- Implement proper garbage collection
- Use efficient image loading libraries
- Optimize background processes

## Testing and Monitoring

- Implement comprehensive performance testing
- Use real-user monitoring (RUM) tools
- Set up performance budgets
- Regular profiling and optimization cycles`,
    author: 'Sarah Mwende',
    date: '2025-10-28',
    readTime: '5 min read',
    category: 'Mobile Development',
    image: '/images/blog/mobile-performance.jpg',
    tags: ['Mobile', 'Performance', 'Optimization', 'React Native'],
    featured: false
  },
  {
    id: 'cloud-architecture-best-practices',
    title: 'Cloud Architecture: Scalable Design Patterns',
    excerpt: 'Essential cloud architecture patterns for building scalable, resilient, and cost-effective applications.',
    content: `Designing for the cloud requires different thinking than traditional architecture. Here are key patterns:

## Microservices Architecture

Benefits of microservices:
- Independent deployment and scaling
- Technology diversity
- Fault isolation
- Team autonomy

## Serverless Computing

When to use serverless:
- Event-driven applications
- Variable workloads
- Cost optimization
- Rapid prototyping

## Data Management Patterns

- Caching strategies (Redis, Memcached)
- Database partitioning and sharding
- Event sourcing and CQRS
- Data replication for availability`,
    author: 'David Kimani',
    date: '2025-10-20',
    readTime: '9 min read',
    category: 'Cloud Computing',
    image: '/images/blog/cloud-architecture.jpg',
    tags: ['Cloud', 'Architecture', 'Scalability', 'AWS'],
    featured: true
  },
  {
    id: 'iot-smart-home-automation',
    title: 'IoT in Smart Home Automation: Security Considerations',
    excerpt: 'Building secure and reliable IoT systems for smart home automation with focus on privacy and data protection.',
    content: `The Internet of Things (IoT) is transforming homes, but security must be a primary consideration from day one.

## Security First Design

Essential security measures:
- End-to-end encryption for all communications
- Regular firmware updates and patch management
- Secure boot and hardware-based security
- Network segmentation for IoT devices

## Privacy Protection

- Local data processing where possible
- Clear data usage policies
- User consent for data collection
- Regular privacy audits

## Reliability and Performance

- Redundant connectivity options
- Local fallback modes
- Quality of Service (QoS) implementation
- Predictive maintenance capabilities`,
    author: 'Geoffrey Mutisya',
    date: '2025-10-15',
    readTime: '6 min read',
    category: 'IoT',
    image: '/images/blog/iot-smart-home.jpg',
    tags: ['IoT', 'Smart Home', 'Security', 'Automation'],
    featured: false
  }
];

export const categories = [
  'All',
  'AI & Machine Learning',
  'Security',
  'Energy',
  'Mobile Development',
  'Cloud Computing',
  'IoT'
];