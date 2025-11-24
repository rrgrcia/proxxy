import { useState } from 'react';
import { ArrowRight, Search, Calendar, User } from 'lucide-react';
import { Link, useParams } from 'react-router';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  author: string;
  date: string;
  url: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Listen: Why the Best Hire Might Not Have the Perfect Resume',
    excerpt: 'Regina Hartley, a seasoned human resources executive with more than 25 years of experience at UPS...',
    image: 'https://proxxy.com/wp-content/uploads/2025/11/1-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'November 2025',
    url: 'https://proxxy.com/listen-why-the-best-hire-might-not-have-the-perfect-resume/'
  },
  {
    id: 2,
    title: 'Designing a Smarter Hiring System: Tools and Metrics Every CEO Should Track',
    excerpt: 'Every CEO understands the pain of a hire that looked perfect on paper but failed in practice...',
    image: 'https://proxxy.com/wp-content/uploads/2025/11/3-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'November 2025',
    url: 'https://proxxy.com/hiring-system/'
  },
  {
    id: 3,
    title: 'The Hidden Cost of Executive Hiring Bias in Leadership Decisions',
    excerpt: 'Most CEOs think they can spot leadership potential instantly. Yet research from Harvard Business...',
    image: 'https://proxxy.com/wp-content/uploads/2025/11/2-400x250.jpg',
    category: 'management',
    author: 'Proxxy',
    date: 'November 2025',
    url: 'https://proxxy.com/hiring-bias/'
  },
  {
    id: 4,
    title: 'Listen: Behavioral Design: Why Your Customers Do the Opposite of What They Say',
    excerpt: 'Most companies still believe they can understand customers by asking them questions...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/12-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/why-your-customers-do-the-opposite-of-what-they-say/'
  },
  {
    id: 5,
    title: 'Click to Sale: A Comprehensive Guide to Building a Retention-Driven Growth Engine',
    excerpt: 'Most SMBs celebrate once a deal closes. Then attention shifts to chasing the next lead...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/2-400x250.jpg',
    category: 'marketing',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/leads-to-customers/'
  },
  {
    id: 6,
    title: 'Lead Quality Over Quantity: The Discipline Most SMBs Lack',
    excerpt: 'SMBs often measure success by the top of the funnel. Leadership celebrates full pipelines...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/32-400x250.jpg',
    category: 'marketing',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/lead-quality-over-quantity/'
  },
  {
    id: 7,
    title: 'Listen: How to Make Yourself More Human in an Automated World',
    excerpt: 'Kevin Roose, New York Times columnist and author of Futureproof: 9 Rules for Humans in the Age of...',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'April 2024',
    url: 'https://proxxy.com/how-to-make-yourself-more-human-in-an-automated-world/'
  },
  {
    id: 8,
    title: 'From Manual Chaos to Automated Clarity: Proxxy Case Study',
    excerpt: 'Like many fast-growing companies, our client faced a familiar tension: sophisticated...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/34-400x250.png',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/manual-chaos-to-automated-clarity/'
  },
  {
    id: 9,
    title: 'Trade Administration For Strategy – A Comprehensive Guide to Automating Busywork',
    excerpt: 'Every CEO knows the pressure of managing operations while trying to focus on long-term strategy...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/24-400x250.png',
    category: 'management',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/how-smb-leaders-can-automate-admin/'
  },
  {
    id: 10,
    title: 'The Hidden Cost of Doing It Manually',
    excerpt: 'Manual work feels productive for many SMB leaders. Every report checked and spreadsheet updated...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/14-400x250.png',
    category: 'technology',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/hidden-cost-of-doing-it-all-manually/'
  },
  {
    id: 11,
    title: 'Proxxy Case Study – Strategic Compensation in a Changing Economy',
    excerpt: 'As with most companies during a shifting economic climate, a professional services firm...',
    image: 'https://proxxy.com/wp-content/uploads/2025/09/21-400x250.png',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'September 2025',
    url: 'https://proxxy.com/strategic-compensation-in-a-changing-economy/'
  },
  {
    id: 12,
    title: '9 Steps on How to Build a Compensation Framework That Withstands Market Shifts',
    excerpt: 'Compensation is one of the fastest-moving levers in business. Inflation hits, competitors announce...',
    image: 'https://proxxy.com/wp-content/uploads/2025/09/31-400x250.png',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'September 2025',
    url: 'https://proxxy.com/how-to-build-a-compensation-framework-for-market-shifts/'
  },
  {
    id: 13,
    title: 'When Compensation Strategy Pushes Employees to "Quiet Quit"',
    excerpt: 'Quiet quitting is no longer a buzzword. It is a measurable business problem draining revenue every...',
    image: 'https://proxxy.com/wp-content/uploads/2025/09/41-400x250.png',
    category: 'management',
    author: 'Proxxy',
    date: 'September 2025',
    url: 'https://proxxy.com/when-compensation-strategy-pushes-employees-to-quiet-quit/'
  },
  {
    id: 14,
    title: 'Listen: Why it Pays to Raise Pay',
    excerpt: 'In this episode of WorkLife with Adam Grant, the focus is on how generous compensation impacts...',
    image: 'https://proxxy.com/wp-content/uploads/2025/10/Featured-Images-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'October 2025',
    url: 'https://proxxy.com/listen-why-it-pays-to-raise-pay/'
  },
  {
    id: 15,
    title: 'Podcast: When Work Becomes Identity',
    excerpt: 'In this TED Talk, Gloria Chan Packer examines why the phrase we are like family at work can be...',
    image: 'https://proxxy.com/wp-content/uploads/2025/01/pexels-magda-ehlers-pexels-1054713-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/podcast-when-work-becomes-identity/'
  },
  {
    id: 16,
    title: 'How to Set Boundaries as a CEO and Keep Authority Intact',
    excerpt: 'Executives face constant demands on their time and energy. Teams want decisions made quickly...',
    image: 'https://proxxy.com/wp-content/uploads/2023/02/how-a-chief-of-staff-improves-your-organization-and-life-proxxy-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2023',
    url: 'https://proxxy.com/how-to-set-boundaries-as-a-ceo-and-keep-authority-intact/'
  },
  {
    id: 17,
    title: 'Shortcut Leadership: The Quick Fix Mentality in the C-Suite',
    excerpt: 'Executives are under relentless pressure. Quarterly earnings, investor calls, market volatility...',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-andrea-piacquadio-3777561-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'April 2024',
    url: 'https://proxxy.com/shortcut-leadership-the-quick-fix-mentality-in-the-c-suite/'
  },
  {
    id: 18,
    title: 'Proxxy Case Study: Work-Life Harmony for Executives',
    excerpt: 'At Proxxy, we believe in work-life harmony for all. This applies to founders, leaders...',
    image: 'https://proxxy.com/wp-content/uploads/2024/07/pexels-olly-3931475-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'July 2024',
    url: 'https://proxxy.com/proxxy-case-study-work-life-harmony-for-executives/'
  },
  {
    id: 19,
    title: 'Trend-Ready Organizations, From Top to Bottom: A Comprehensive Guide',
    excerpt: 'Spotting a trend is one thing. Building the muscle to detect, interpret, and act on signals...',
    image: 'https://proxxy.com/wp-content/uploads/2025/08/21-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'August 2025',
    url: 'https://proxxy.com/how-to-build-a-trend-ready-organization/'
  },
  {
    id: 20,
    title: 'How Advisory Boards in SMBs Improve CEO Decision-Making',
    excerpt: 'A 2024 Deloitte survey found that 64% of SMB CEOs admit they lack access to the expertise needed...',
    image: 'https://proxxy.com/wp-content/uploads/2025/08/3-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'August 2025',
    url: 'https://proxxy.com/advisory-boards-in-smbs/'
  },
  {
    id: 21,
    title: 'Corporate Governance 101: A Guide for SMBs Made Practical',
    excerpt: 'A PwC study found that companies with effective governance practices see shareholder returns up to...',
    image: 'https://proxxy.com/wp-content/uploads/2025/08/2-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'August 2025',
    url: 'https://proxxy.com/corporate-governance-101/'
  },
  {
    id: 22,
    title: 'Proxxy Case Study: Nurturing High-Potential Employees',
    excerpt: 'A rapidly growing company found itself at a pivotal moment. With expansion on the...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/2-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/nurturing-high-potential-employees/'
  },
  {
    id: 23,
    title: 'Preparing For Exit: How to Create Value For Your Company',
    excerpt: 'In the latest episode of The Leader List, Bryon Morrison, CEO and co-founder of Proxxy, is...',
    image: 'https://proxxy.com/wp-content/uploads/2024/06/Youtube-Thumbnails-1-400x250.png',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'June 2024',
    url: 'https://proxxy.com/preparing-for-exit/'
  },
  {
    id: 24,
    title: 'Attracting Ideal Buyers with SMB Sale Marketing Strategies',
    excerpt: 'In the world of commerce, small and medium-sized businesses (SMBs) embody the engine...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Attracting-Ideal-Buyers-with-SMB-Sale-Marketing-Strategies-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/smb-sale-marketing-strategies/'
  },
  {
    id: 25,
    title: 'Small Business Marketing Guide to Boost Sales via Digital Strategy',
    excerpt: 'In the digital era, the lines between the physical and the online marketplace blur. Small...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Small-Business-Marketing-Guide-to-Boost-Sales-via-Digital-Strategy-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/small-business-marketing-guide/'
  },
  {
    id: 26,
    title: 'How to Advertise Small Business for Sale for a Profitable Exit',
    excerpt: 'Transacting a small business can be both an exciting and intimidating endeavor. A significant...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/How-to-Advertise-Small-Business-for-Sale-for-a-Profitable-Exit-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/how-to-advertise-small-business-for-sale/'
  },
  {
    id: 27,
    title: 'The Power of Dynamic Small Business for Sale Promotion',
    excerpt: 'In the intricate world of business transactions, a successful exit strategy hinges on a crucial...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/The-Power-of-Dynamic-Small-Business-for-Sale-Promotion-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/small-business-for-sale-promotion/'
  },
  {
    id: 28,
    title: 'Pro Tactics for Marketing Small Business for Sale',
    excerpt: 'Marketing a small business for sale is a strategic endeavor that demands foresight, meticulous...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Marketing-Small-Business-for-Sale-Pro-Tactics-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/marketing-a-small-business-for-sale/'
  },
  {
    id: 29,
    title: 'Marketing Tactics for a Profitable SMB Sale',
    excerpt: 'Navigating a small or medium-sized business (SMB) sale in today fluctuating business environment...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Marketing-Tactics-for-Profitable-SMB-for-Sale-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/smb-for-sale/'
  },
  {
    id: 30,
    title: 'Boost Your Business Sale: How to Market a Small Business',
    excerpt: 'Embarking on a journey to market a small business for sale is akin to preparing for a grand...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Boost-Your-Sale-How-to-Market-a-Small-Business-Effectively-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/how-to-market-a-small-business-for-sale/'
  },
  {
    id: 31,
    title: 'Expert Handbook on Negotiating Family Business Sale',
    excerpt: 'The journey of negotiating a family business sale is often paved with personal emotions, financial...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Experts-Handbook-on-Negotiating-Family-Business-Sale-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/negotiating-family-business-sale/'
  },
  {
    id: 32,
    title: 'Proactive Measures for Finding Buyers for a Family-Owned Business',
    excerpt: 'In the dynamic world of business, there are a ton of variables involved in finding buyers for a...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Proactive-Measures-for-Finding-Buyers-for-a-Family-Owned-Business-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/finding-buyers-for-a-family-owned-business/'
  },
  {
    id: 33,
    title: 'Strategic Game Plan on How to Sell a Family Business',
    excerpt: 'Unlocking the secrets of how to sell a family business can seem overwhelming. However, with the...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Strategic-Game-Plan-on-How-to-Sell-a-Family-Business-Efficiently-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/how-to-sell-a-family-business/'
  },
  {
    id: 34,
    title: 'How to Increase Your Family-Owned Business Valuation',
    excerpt: 'When it comes to the complex world of commerce, accurately calculating a family-owned business...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/How-to-Increase-Your-Family-Owned-Business-Valuation-Top-Tips-Strategies-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-owned-business-valuation/'
  },
  {
    id: 35,
    title: 'Tips to Overcome Family Business Sale Obstacles',
    excerpt: 'Navigating the treacherous waters of selling a family business can be arduous. Steeped in...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Overcoming-Family-Business-Sale-Obstacles-Transforming-Challenges-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-business-sale-obstacles/'
  },
  {
    id: 36,
    title: 'Family Business Succession Planning: A Guide for Legacy Continuation',
    excerpt: 'A family business is often more than a source of income—it is a legacy, an embodiment of years of...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Family-Business-Succession-Planning-A-Guide-for-Legacy-Continuation-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-business-succession-planning/'
  },
  {
    id: 37,
    title: 'Ace the Transition: Turn Family-Owned Business Exit Planning into Reality',
    excerpt: 'The smart business owner plans for the future as a part of their professional journey. A...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Acing-the-Transition-Turning-Family-Owned-Business-Exit-Planning-into-Reality-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-owned-business-exit-planning/'
  },
  {
    id: 38,
    title: 'An In-Depth Guide to Selling a Small Family Business Successfully',
    excerpt: 'Selling a small family business can be both an emotional and pragmatic journey. It is a transaction...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/An-In-Depth-Guide-to-Selling-a-Small-Family-Business-Successfully-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/selling-a-small-family-business/'
  },
  {
    id: 39,
    title: 'Key Strategies for Selling a Family-Owned Business for Sale',
    excerpt: 'In the world of commerce, family-owned businesses stand as enduring pillars of stability and...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Strategies-for-Selling-a-Family-Owned-Business-Overcoming-Emotional-and-Operational-Challenges-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-owned-business-for-sale/'
  },
  {
    id: 40,
    title: 'Family Business Transition: Pathway to Success in Selling Your Legacy',
    excerpt: 'Written by: Bryon Morrison A family business transition undoubtedly requires a lot of strategy....',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Family-Business-Transition-Pathway-to-Success-in-Selling-Your-Legacy-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/family-business-transition/'
  },
  {
    id: 41,
    title: 'How Types of 7a Loans Influence the Small Business Ecosystem',
    excerpt: 'The economic ecosystem of small businesses thrives on a robust financial backbone. This backbone...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/How-Types-of-7a-Loans-Influence-the-Small-Business-Ecosystem-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/types-of-7a-loans/'
  },
  {
    id: 42,
    title: 'Small Business Acquisition Financing: Unfolding the Best Financing Options',
    excerpt: 'In the business world, one term you may have come across is acquisition financing, more...',
    image: 'https://proxxy.com/wp-content/uploads/2023/07/Small-Business-Acquisition-Financing-Unfolding-the-Best-Financing-Options-400x250.jpg',
    category: 'selling-business',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/small-business-acquisition-financing/'
  },
  {
    id: 43,
    title: 'Proxxy Case Study: How a CEO Regained Balance',
    excerpt: 'Our client came to Proxxy overwhelmed and stretched thin, with a clear concern:...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/3-1-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/how-a-ceo-regained-balance/'
  },
  {
    id: 44,
    title: 'Proxxy Case Study: How Do I Future-Proof Our Tech Stack?',
    excerpt: 'Our client was struggling with a patchwork of disconnected systems that created friction...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/2-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/proxxy-case-study-how-do-i-future-proof-our-tech-stack/'
  },
  {
    id: 45,
    title: 'Proxxy Case Study: Fostering Innovation from the Top',
    excerpt: 'Our client, the founder of a strategy consulting firm, was facing a common but deeply...',
    image: 'https://proxxy.com/wp-content/uploads/2025/06/4-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/innovation-case-study/'
  },
  {
    id: 46,
    title: 'Proxxy Case Study: Implementing Lean to Cut Costs Without Cutting Corners',
    excerpt: 'In a rapidly changing economic climate, a mid-sized digital marketing agency faced a...',
    image: 'https://proxxy.com/wp-content/uploads/2025/06/21-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/lean-for-smbs-case-study/'
  },
  {
    id: 47,
    title: 'Proxxy Case Study – Ready to Scale! Or Are We?',
    excerpt: 'After six years in business, our client had built a strong reputation for providing...',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/Featured-Images-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/ready-to-scale-case-study/'
  },
  {
    id: 48,
    title: 'Proxxy Case Study: More Time for the Right Stuff',
    excerpt: 'Our client day was packed with tasks, habits, and reporting processes that had...',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/34-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/more-time-for-the-right-stuff-case-study/'
  },
  {
    id: 49,
    title: 'Proxxy Case Study: Navigating Economic Shifts During Uncertain Times',
    excerpt: 'As Q1 unfolded, the economic environment in the US and beyond revealed signs of...',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/32-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/economic-downturn-into-an-opportunity-case-study/'
  },
  {
    id: 50,
    title: 'Proxxy Case Study – Growing from Intuition to Data-Driven',
    excerpt: 'Proxxy client had built a strong business and a solid reputation for taking care of...',
    image: 'https://proxxy.com/wp-content/uploads/2025/03/11-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'March 2025',
    url: 'https://proxxy.com/intuition-to-data/'
  },
  {
    id: 51,
    title: 'Proxxy Case Study – Handing Over the CEO Reins',
    excerpt: 'As our client prepared for a leadership transition, the challenge was twofold: ensuring...',
    image: 'https://proxxy.com/wp-content/uploads/2025/03/1-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'March 2025',
    url: 'https://proxxy.com/leadership-transition-case-study/'
  },
  {
    id: 52,
    title: 'Proxxy Case Study: Liability Risks Seemingly Everywhere',
    excerpt: 'Our client raised concerns about two significant business liability areas—employee...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/Featured-Images-1-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/business-liability-proxxy-case-study/'
  },
  {
    id: 53,
    title: 'Proxxy Case Study: My Organization Needs More Leaders',
    excerpt: 'Our client had experienced over 20% growth year-over-year for three consecutive years...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/2-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/my-organization-needs-more-leaders/'
  },
  {
    id: 54,
    title: 'Proxxy Case Study: How Do I Prepare for Growth?',
    excerpt: 'Our client had experienced inconsistent growth patterns, characterized by periods of...',
    image: 'https://proxxy.com/wp-content/uploads/2025/01/Featured-Images-1-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/how-to-prepare-for-growth/'
  },
  {
    id: 55,
    title: 'How Do We Handle the Holiday Bonus?: Proxxy Case Study',
    excerpt: 'As the holidays approached, our client faced a challenge: how best to reward their...',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/311-400x250.png',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/how-to-handle-the-holiday-bonus/'
  },
  {
    id: 56,
    title: 'Proxxy Case Study: We Do Not Have Enough Leads',
    excerpt: 'Our client, a company with a long-standing reputation in the call-answering industry,...',
    image: 'https://proxxy.com/wp-content/uploads/2024/11/Featured-Images-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'November 2024',
    url: 'https://proxxy.com/not-enough-leads/'
  },
  {
    id: 57,
    title: 'My Leadership Team Seems To Be On Different Pages: Proxxy Case Study',
    excerpt: 'Our client, a fast-growing company in the advertising industry, faced challenges with...',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/34-400x250.png',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/business-operating-system-case-study/'
  },
  {
    id: 58,
    title: 'Proxxy Case Study: I am Losing Customers, What Do I Do?',
    excerpt: 'Our client was a well-established company with a strong executive leadership team....',
    image: 'https://proxxy.com/wp-content/uploads/2024/10/26-400x250.png',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'October 2024',
    url: 'https://proxxy.com/customer-retention-case-study/'
  },
  {
    id: 59,
    title: 'COO to CEO: Eliminating the Bottleneck – Proxxy Case Study',
    excerpt: 'Our client had recently transitioned from COO to CEO, but had yet to replace their...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/pexels-artempodrez-5716037-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/executive-enablement-case-study/'
  },
  {
    id: 60,
    title: 'How Do You Keep Up With All Your Contacts: Proxxy Case Study',
    excerpt: 'Our client was struggling to keep up with their numerous personal and professional...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/43-400x250.jpg',
    category: 'case-studies',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/how-do-you-keep-up-with-all-your-contact-proxxy-case-study/'
  },
  {
    id: 61,
    title: 'The Complete Guide to Career Mapping',
    excerpt: 'Your Monthly Multiplier - May 2021. The Complete Guide to Career Mapping. Free for a limited time...',
    image: 'https://proxxy.com/wp-content/uploads/2021/04/careermapping2.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'May 2021',
    url: 'https://proxxy.com/career-mapping/'
  },
  {
    id: 62,
    title: 'Special Interest Groups',
    excerpt: 'Your Monthly Multiplier - May 2021. Guide to special interest groups. Free for a limited time...',
    image: 'https://proxxy.com/wp-content/uploads/2021/05/LL_Design_Templates.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'May 2021',
    url: 'https://proxxy.com/special-interest-groups/'
  },
  {
    id: 63,
    title: 'Employee Engagement',
    excerpt: 'Your Monthly Multiplier - February 2021. Employee engagement strategies that drive results. Free for a limited time only. What are the key drivers of employee engagement in modern workplaces?',
    image: 'https://proxxy.com/wp-content/uploads/2021/03/EE_Image-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'February 2021',
    url: 'https://proxxy.com/employee-engagement/'
  },
  {
    id: 64,
    title: 'Culture Creation and Management',
    excerpt: 'Your Leader List - August 2021. How to create and manage your office culture. Free for a limited time...',
    image: 'https://proxxy.com/wp-content/uploads/2021/06/Upcoming_Culture-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'August 2021',
    url: 'https://proxxy.com/culture-creation-and-management/'
  },
  {
    id: 65,
    title: 'Personal Reputation Management',
    excerpt: 'Your Monthly Multiplier - January 2021. Personal Reputation Management. Understanding how to build and maintain your professional reputation in the digital age.',
    image: 'https://proxxy.com/wp-content/uploads/2021/01/Personal-Reputation-Management-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'January 2021',
    url: 'https://proxxy.com/personal-reputation-management-3/'
  },
  {
    id: 66,
    title: 'Guide to Strategic Planning Sessions',
    excerpt: 'The Leaders List - November 2023. Strategic Planning Sessions. Free for a limited time only. What are the essential components of effective strategic planning?',
    image: 'https://proxxy.com/wp-content/uploads/2023/03/LL_Design_Templates-1-400x250.png',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'November 2023',
    url: 'https://proxxy.com/guide-to-strategic-planning/'
  },
  {
    id: 67,
    title: 'Personal CRM',
    excerpt: 'Your Leader List - June 2021. Guide to Personal CRM. Free for a limited time only. Learn how to manage your professional relationships effectively.',
    image: 'https://proxxy.com/wp-content/uploads/2021/06/CRMMainLL-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'June 2021',
    url: 'https://proxxy.com/personal-crm/'
  },
  {
    id: 68,
    title: 'Tax Tips for Business Growth',
    excerpt: 'Your Monthly Multiplier - March 2021. Growth Tax Tips. Free for a limited time only. Strategic tax planning insights for business growth and optimization.',
    image: 'https://proxxy.com/wp-content/uploads/2021/04/tax2-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'March 2021',
    url: 'https://proxxy.com/growth-tax-tips/'
  },
  {
    id: 69,
    title: 'Business Operating System',
    excerpt: 'Your Monthly Multiplier - November 2020. Business Operating Systems. Free for a limited time only. How to implement effective business operating systems that scale.',
    image: 'https://proxxy.com/wp-content/uploads/2023/03/Untitled-design-400x250.jpg',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'November 2020',
    url: 'https://proxxy.com/business-operating-system-monthly-multiplier/'
  },
  {
    id: 70,
    title: 'Customer Relationship Management Systems',
    excerpt: 'Your Monthly Multiplier - November 2020. Customer Relationship Management. Free for a limited time. Implementing CRM systems that drive customer success and business growth.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=250&fit=crop',
    category: 'whitepapers',
    author: 'Proxxy',
    date: 'November 2020',
    url: 'https://proxxy.com/customer-relationship-management-systems/'
  },
  {
    id: 71,
    title: 'How to Spot Trends As An SMB CEO',
    excerpt: 'McKinsey study found that companies that act on emerging trends grow revenues twice as fast as...',
    image: 'https://proxxy.com/wp-content/uploads/2025/08/3-1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'August 2025',
    url: 'https://proxxy.com/how-to-spot-trends-as-a-ceo/'
  },
  {
    id: 72,
    title: '5 Tips on How to Identify Your High-Potential Employees',
    excerpt: 'Only 14% of CEOs feel confident they have the talent to drive growth (DDI Global Leadership...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/2-1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/how-to-identify-high-potential-employees/'
  },
  {
    id: 73,
    title: 'Comprehensive Guide to Building a Leadership Pipeline Through Talent Development',
    excerpt: 'Only 18% of frontline managers feel confident in their ability to develop future leaders...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/1-1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/leadership-pipeline-through-talent-development/'
  },
  {
    id: 74,
    title: 'The Hidden Costs of Bad Tech Decisions',
    excerpt: 'Technology is supposed to save time and make work easier. For a lot of small and mid-sized...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/4-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/hidden-costs-of-bad-tech-decisions/'
  },
  {
    id: 75,
    title: 'Technology Investments 101: Future-Proofing Tech Processes for SMBs',
    excerpt: 'Technology investments are some of the highest-stakes decisions small and mid-sized businesses...',
    image: 'https://proxxy.com/wp-content/uploads/2025/07/1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/technology-investments-101-future-proofing-tech-processes/'
  },
  {
    id: 76,
    title: 'Leading Innovation: Strategies for Building Creative Teams',
    excerpt: '84% of executives say innovation is critical for growth. Only 6% are satisfied with their...',
    image: 'https://proxxy.com/wp-content/uploads/2025/06/3-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/how-to-lead-innovation/'
  },
  {
    id: 77,
    title: 'Think Like a Startup: Leadership Tactics for CEOs',
    excerpt: 'What do startups do that most SMBs do not? They move fast, test often, and stay obsessed with the...',
    image: 'https://proxxy.com/wp-content/uploads/2025/06/2-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/think-like-a-startup-leadership-tactics/'
  },
  {
    id: 78,
    title: 'Lean BOS for SMBs: A Step-by-Step Guide to Cutting Costs Without Cutting Corners',
    excerpt: 'Implementing lean practices effectively allows small and medium-sized businesses (SMBs) to reduce...',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/Blog-Covers-Featured-Content-5-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/lean-bos-for-smbs/'
  },
  {
    id: 79,
    title: 'Speak to Lead: A Guide for Modern Leaders',
    excerpt: 'For today small and midsize business (SMB) leaders, communication is not an accessory to...',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/23-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/communication-guide-for-leaders/'
  },
  {
    id: 80,
    title: 'Managing and Surviving Economic Downturns with Lawrence King of Headstorm',
    excerpt: 'In this episode of The Leader List, Bryon Morrison sits down with Lawrence King to break down...',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/Youtube-Thumbnails-3-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/watch-surviving-economic-downturns-leaders-list/'
  },
  {
    id: 81,
    title: 'Resilience in Action: How Nimble Companies Thrived In Downturns',
    excerpt: 'Economic downturns are inevitable. The 2008 Global Financial Crisis, the COVID-19 pandemic, and...',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/12-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/learn-how-famous-companies-like-netflix-airbnb-and-ford-navigated-major-economic-downturns-and-emerged-stronger/'
  },
  {
    id: 82,
    title: 'Navigating Economic Shifts: Step-by-Step Strategies for SMB CEOs',
    excerpt: 'Economic volatility impacts every industry differently, but service-based businesses often face...',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/22-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/navigating-economic-shifts-smb-ceo-strategies/'
  },
  {
    id: 83,
    title: 'Succession Planning: The Blueprint for Growing and Sustaining Your Business',
    excerpt: 'Most business owners delay succession planning because they associate it solely with selling the...',
    image: 'https://proxxy.com/wp-content/uploads/2025/03/3-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'March 2025',
    url: 'https://proxxy.com/succession-planning/'
  },
  {
    id: 84,
    title: 'Family or Future? The Truth About Succession Planning',
    excerpt: 'Family-owned SMBs are the backbone of many economies, accounting for approximately 64% of the U.S....',
    image: 'https://proxxy.com/wp-content/uploads/2025/03/2-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'March 2025',
    url: 'https://proxxy.com/family-business-succession/'
  },
  {
    id: 85,
    title: 'Watch: Navigating Legal Challenges for Small Businesses with Kenneth Johnston of JCG',
    excerpt: 'In this episode of The Leader List, Proxxy Co-founder Tony Amador sits down with Kenneth...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/JCG-TONY-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/legal-challenges-for-small-businesses/'
  },
  {
    id: 86,
    title: 'Watch: How AI is Making Delegation Easier',
    excerpt: 'Delegation only works in an environment built on trust. - Logan Speights In this episode of The...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/Youtube-Thumbnails-1-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/how-to-delegate-leaders-list/'
  },
  {
    id: 87,
    title: 'The CEO 6-Step Guide to Delegation: Train, Scale Faster, and Stay Focused',
    excerpt: 'Delegation is often misunderstood. Many leaders hesitate to delegate due to fear of mistakes,...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/3-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/ceos-6-step-guide-to-delegation/'
  },
  {
    id: 88,
    title: 'Striking the Perfect Balance: Leadership vs. Micromanagement',
    excerpt: 'Delegation and micromanagement often exist at opposite ends of the leadership spectrum. While...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/how-to-delegate/'
  },
  {
    id: 89,
    title: 'Podcast: Do You Need a Strategy Before You Can Execute?',
    excerpt: 'Gary Vaynerchuk is a serial entrepreneur and the Chairman of VaynerX, a modern-day communications...',
    image: 'https://proxxy.com/wp-content/uploads/2025/01/pexels-sebastian-411207-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/strategy-and-execution/'
  },
  {
    id: 90,
    title: 'Strategy as Choice | Ted Talk Featuring Nick Hansen',
    excerpt: 'At its core, strategy is about making choices. Yet, what often goes overlooked is how our approach...',
    image: 'https://proxxy.com/wp-content/uploads/2025/01/pexels-magda-ehlers-pexels-1054713-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/strategy-podcast-ted-talk/'
  },
  {
    id: 91,
    title: 'Strategic Vision Setting: Implementing Your Plan',
    excerpt: 'Did you know that companies with clearly articulated strategic plans are 40% more likely to...',
    image: 'https://proxxy.com/wp-content/uploads/2025/01/pexels-olly-3760514-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/strategic-vision-setting/'
  },
  {
    id: 92,
    title: 'Year-End Review of Financial and Business Performance: A Comprehensive Guide for SMBs',
    excerpt: 'As the year draws to a close, 85% of small and medium-sized businesses (SMBs) report an increase...',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/312-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/year-end-reflections-financial-and-business-performance-for-smbs/'
  },
  {
    id: 93,
    title: 'Podcast: 5 Ways Leaders Can Adapt To Shifting Geopolitics',
    excerpt: 'What will the world look like in 2030? International business consultant Nikolaus S. Lang predicts...',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/212-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/leaders-adapt-to-shifting-geopolitics/'
  },
  {
    id: 94,
    title: 'Hey SMB Founder! Lose the Cape – Superhero Mode Is Holding Your Company Back',
    excerpt: 'Small business founders often find themselves in a familiar yet problematic role: the superhero....',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/Featured-Images-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/super-hero-ceo-lose-the-cape/'
  },
  {
    id: 95,
    title: 'Podcast: Do not Underestimate the Power of Appreciation with Adam Grant',
    excerpt: 'In the Hurry Slowly podcast episode titled Adam Grant: Do not Underestimate the Power of...',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/410-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/adam-grant-podcast/'
  },
  {
    id: 96,
    title: 'Watch: Cybersecurity for SMBs with Logan Speights',
    excerpt: 'In this edition of The Leader List, Bryon Morrison and Logan Speights, Proxxy CEOs, discuss...',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/6-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/cybersecurity-for-smb/'
  },
  {
    id: 97,
    title: 'Proxxy at DealCon 2024',
    excerpt: 'Proxxy is thrilled to announce our sponsorship of DealCon 2024, an exclusive event designed for...',
    image: 'https://proxxy.com/wp-content/uploads/2024/09/growth-assessment-1-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'September 2024',
    url: 'https://proxxy.com/proxxy-dealcon-2024/'
  },
  {
    id: 98,
    title: 'Functional Maturity: The Answer to the CEO Bottleneck',
    excerpt: 'Running a business long enough, you quickly realize you can not do everything yourself. For Founder...',
    image: 'https://proxxy.com/wp-content/uploads/2024/07/pexels-olly-3931475-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2024',
    url: 'https://proxxy.com/functional-maturity-the-answer-to-the-ceo-bottleneck/'
  },
  {
    id: 99,
    title: 'The Service-Profit Chain: Serve Your Staff and the Profits Follow',
    excerpt: 'In today competitive business landscape, Small and Medium-sized Businesses (SMBs) face the...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/pexels-n-voitkevich-6863252-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/service-profit-chain-model/'
  },
  {
    id: 100,
    title: 'Embedding the Service Design Mindset in Your Organization: A Focus on Employees',
    excerpt: 'In today rapidly evolving business landscape, the concept of service design is gaining traction...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/25-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/service-design-mindset/'
  },
  {
    id: 101,
    title: 'Optimizing Your Offering: How to Create a Customer Journey Map',
    excerpt: 'A Customer Journey Map is an invaluable tool for service-based SMBs aiming to enhance their...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/52-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/optimizing-service-experience-a-guide-to-service-journey-mapping-for-smbs/'
  },
  {
    id: 102,
    title: 'Lots of Issues, Where Do I Start: Proxxy Case Study',
    excerpt: 'Our client was struggling with several factors, including staff turnover, lack of clear...',
    image: 'https://proxxy.com/wp-content/uploads/2024/07/35-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'July 2024',
    url: 'https://proxxy.com/service-profit-chain-case-study/'
  },
  {
    id: 103,
    title: 'Watch: Turning Plans into Action Through Strategic Planning with Bryon and Tony',
    excerpt: 'In this episode, we will dive deeper into the art of strategic planning – focusing on the numerous...',
    image: 'https://proxxy.com/wp-content/uploads/2021/12/tips-on-strategic-planning-proxxy-chief-of-staff-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2021',
    url: 'https://proxxy.com/strategic-planning-with-bryon-tony/'
  },
  {
    id: 104,
    title: 'Watch: Cultivating SMB Culture',
    excerpt: 'In a new episode of The Leaders List, Tony Amador of Proxxy explores why culture in small to...',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/maxresdefault-400x250.webp',
    category: 'leadership',
    author: 'Proxxy',
    date: 'April 2024',
    url: 'https://proxxy.com/cultivating-smb-culture/'
  },
  {
    id: 105,
    title: 'Driving Business Growth Through AI in Email Marketing',
    excerpt: 'Email marketing has proven its worth as a formidable tool in the arsenal of customer relationship...',
    image: 'https://proxxy.com/wp-content/uploads/2024/02/pexels-cottonbro-studio-6153354-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'February 2024',
    url: 'https://proxxy.com/ai-in-email-marketing/'
  },
  {
    id: 106,
    title: 'Championing the Challenger Sale Mindset: A Guide to Aligning Sales and Marketing Departments',
    excerpt: 'The Challenger Sale methodology, backed by a groundbreaking study involving over 6,000 sales...',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/Blog-Covers-Featured-Content-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/challenger-sale-in-sales-marketing/'
  },
  {
    id: 107,
    title: 'Creating a Winning Team: A Strategic Approach to Unify Sales and Marketing',
    excerpt: 'Effective leadership is key in accelerating teamwork and decision-making. An interesting find from...',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/Blog-Covers-Featured-Content-1-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/single-leadership-unify-sales-and-marketing/'
  },
  {
    id: 108,
    title: 'ROI of Sales-Marketing Alignment',
    excerpt: 'In the challenging business world, small and medium business (SMB) leaders often find themselves...',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/pexels-fauxels-3184418-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/sales-marketing-alignment/'
  },
  {
    id: 109,
    title: 'Podcast Recap: Mastering Value Proposition Pivot for Client Needs',
    excerpt: 'In this episode of Collective54 Pro Serv Podcast, Tony Amador, Co-founder and Chief Client...',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/pexels-pixabay-164755-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/mastering-value-proposition-pivot/'
  },
  {
    id: 110,
    title: 'How Work-Life Harmony is Shaping the Modern Work Culture',
    excerpt: 'Out With the Old, In With the New The executives you hear parroting the statement, Things are...',
    image: 'https://proxxy.com/wp-content/uploads/2023/09/pasted-image-0-400x250.png',
    category: 'leadership',
    author: 'Proxxy',
    date: 'September 2023',
    url: 'https://proxxy.com/work-life-harmony/'
  },
  {
    id: 111,
    title: 'How Staff Communication Can Propel Your Business Success',
    excerpt: 'In a world where businesses are racing to be at the forefront of innovation, one factor remains a...',
    image: 'https://proxxy.com/wp-content/uploads/2023/09/pasted-image-0-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'September 2023',
    url: 'https://proxxy.com/staff-communication/'
  },
  {
    id: 112,
    title: 'Employee Engagement: Unleashing the Power of Your Team',
    excerpt: 'Employee engagement is the lifeblood of every workplace. It establishes the essential connection...',
    image: 'https://proxxy.com/wp-content/uploads/2023/09/pexels-yan-krukau-7794041-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'September 2023',
    url: 'https://proxxy.com/improve-employee-engagement-tips/'
  },
  {
    id: 113,
    title: 'Work From Home Culture: A Guide to Managing Remote Teams',
    excerpt: 'In recent years, the concept of work from home (WFH) has gained immense popularity across...',
    image: 'https://proxxy.com/wp-content/uploads/2021/09/work-from-home-culture-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'September 2021',
    url: 'https://proxxy.com/work-from-home-culture/'
  },
  {
    id: 114,
    title: 'Navigating the World of Business Support: Executive Assistant vs Chief of Staff',
    excerpt: 'The modern executive calendar is a deodorant commercial. You can not help but sweat a little (or a...',
    image: 'https://proxxy.com/wp-content/uploads/2023/03/pexels-ketut-subiyanto-4963436-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'March 2023',
    url: 'https://proxxy.com/executive-assistant-vs-chief-of-staff/'
  },
  {
    id: 115,
    title: 'Top Reasons to Career Map',
    excerpt: 'A thriving career map should be tailored to the individual employee and attainable within the...',
    image: 'https://proxxy.com/wp-content/uploads/2021/08/reasons-to-career-map-400x250.jpg',
    category: 'leadership',
    author: 'Proxxy',
    date: 'August 2021',
    url: 'https://proxxy.com/four-reasons-to-career-map/'
  },
  {
    id: 116,
    title: 'Lean Practices for Small Business Budgeting: Spend Smarter, Not Less',
    excerpt: 'Budgets should not be spreadsheets of restraint but blueprints for growth. Too often, small businesses treat budgeting as an exercise in limiting spend instead of maximizing impact...',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/pexels-n-voitkevich-6863252-400x250.jpg',
    category: 'management',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/lean-practices-for-smb/'
  },
  {
    id: 117,
    title: 'How to Ensure Workforce Resilience in Times of Crisis',
    excerpt: 'Develop proactive SMB crisis plans, engage employees to ensure workforce resilience, and ensure business continuity through these insights.',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/2-1-400x250.jpg',
    category: 'management',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/how-to-ensure-workforce-resilience-in-times-of-crisis/'
  },
  {
    id: 118,
    title: 'How Poor Communication Affects Your Business',
    excerpt: 'Explore how poor communication from the top quietly damage company culture, and what to fix before it spreads.',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/13-400x250.png',
    category: 'management',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/how-poor-communication-affects-your-business/'
  },
  {
    id: 119,
    title: 'Streamline Operations: Tactics to Refine Daily Workflows',
    excerpt: 'Discover how SMB CEOs can streamline daily operations to improve efficiency, reduce costs, and maximize business performance.',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/25-400x250.jpg',
    category: 'management',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/streamline-operations/'
  },
  {
    id: 120,
    title: '2025 Small Business Risks to Look Out For',
    excerpt: 'Discover the critical small business risks that service-based companies face and learn how to mitigate them effectively.',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/228-400x250.png',
    category: 'management',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/2025-small-business-risk/'
  },
  {
    id: 121,
    title: 'How to Protect Your Business: A Step-by-Step Guide',
    excerpt: 'This step-by-step guide offers strategies on how to protect your business. Learn law compliance, contract drafting & liability insurance.',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/330-400x250.png',
    category: 'management',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/how-to-protect-your-business-a-step-by-step-guide/'
  },
  {
    id: 122,
    title: 'Podcast: Mastering Trendspotting - How Leaders Balance Today\'s Wins with Tomorrow\'s Moves',
    excerpt: 'Learn how successful leaders identify emerging trends while maintaining focus on current business priorities and growth.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'August 2025',
    url: 'https://proxxy.com/mastering-trendspotting-how-leaders-balance-todays-wins-with-tomorrows-moves/'
  },
  {
    id: 123,
    title: 'Watch: Recruiting as a Leader',
    excerpt: 'Essential strategies and best practices for recruiting top talent in a competitive market as a business leader.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'July 2025',
    url: 'https://proxxy.com/recruiting-as-a-leader/'
  },
  {
    id: 124,
    title: 'Listen: How AI Could Empower Any Business',
    excerpt: 'Discover practical ways artificial intelligence can transform and empower businesses of all sizes and industries.',
    image: 'https://proxxy.com/wp-content/uploads/2024/02/pexels-cottonbro-studio-6153354-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/listen-how-ai-could-empower-any-business/'
  },
  {
    id: 125,
    title: 'Watch: How to Innovate as a Leader',
    excerpt: 'Learn the key principles and practices that enable leaders to drive innovation within their organizations.',
    image: 'https://proxxy.com/wp-content/uploads/2025/06/3-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'June 2025',
    url: 'https://proxxy.com/how-to-innovate-as-a-leader/'
  },
  {
    id: 126,
    title: 'TED Talk: Lean Principles for Business Success',
    excerpt: 'Explore how lean methodologies can drive efficiency and growth in modern businesses through this insightful TED Talk.',
    image: 'https://proxxy.com/wp-content/uploads/2023/12/Blog-Covers-Featured-Content-5-400x250.png',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'May 2025',
    url: 'https://proxxy.com/lean-ted-talk/'
  },
  {
    id: 127,
    title: 'Watch: How to Lead in a Crisis',
    excerpt: 'Critical leadership strategies and tactics for navigating through business crises and uncertain times.',
    image: 'https://proxxy.com/wp-content/uploads/2025/04/12-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'April 2025',
    url: 'https://proxxy.com/how-to-lead-in-a-crisis/'
  },
  {
    id: 128,
    title: 'Podcast: Communication Excellence for Leaders',
    excerpt: 'Master the art of effective communication as a leader to inspire teams and drive organizational success.',
    image: 'https://proxxy.com/wp-content/uploads/2025/05/23-400x250.png',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'March 2025',
    url: 'https://proxxy.com/communication-podcast/'
  },
  {
    id: 129,
    title: 'Watch: Simplify to Scale',
    excerpt: 'Learn how simplifying processes and operations can unlock scalability and sustainable growth for your business.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'February 2025',
    url: 'https://proxxy.com/simplify-to-scale-podcast/'
  },
  {
    id: 130,
    title: 'Watch: Operational Efficiency with Brenda Busch',
    excerpt: 'Industry expert Brenda Busch shares proven strategies for improving operational efficiency in service businesses.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'January 2025',
    url: 'https://proxxy.com/operational-efficiency-with-brenda-busch/'
  },
  {
    id: 131,
    title: 'Watch: How to Improve Small Business Efficiency',
    excerpt: 'Practical tips and strategies to boost efficiency and productivity in small business operations.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'December 2024',
    url: 'https://proxxy.com/improve-small-business-efficiency/'
  },
  {
    id: 132,
    title: 'Watch: What Really Triggered the 2008 Crisis',
    excerpt: 'An in-depth analysis of the factors that led to the 2008 financial crisis and lessons for business leaders.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'November 2024',
    url: 'https://proxxy.com/what-really-triggered-the-2008-crisis/'
  },
  {
    id: 133,
    title: 'Watch: Succession Planning - The Leader\'s List',
    excerpt: 'Essential insights on succession planning to ensure business continuity and long-term success.',
    image: 'https://proxxy.com/wp-content/uploads/2025/03/3-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'October 2024',
    url: 'https://proxxy.com/succession-planning-podcast-the-leaders-list/'
  },
  {
    id: 134,
    title: 'Watch: Work Style Assessment with Tony Amador and Amy Laczkowski',
    excerpt: 'Learn about work style assessments and how they can improve team dynamics and organizational performance.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'September 2024',
    url: 'https://proxxy.com/work-style-assessment-with-tony-amador-and-amy-laczkowski/'
  },
  {
    id: 135,
    title: 'Listen: Small Businesses Face Big Challenges from Liability',
    excerpt: 'Understand the liability challenges facing small businesses and how to protect your company.',
    image: 'https://proxxy.com/wp-content/uploads/2025/02/Featured-Images-1-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'August 2024',
    url: 'https://proxxy.com/listen-small-businesses-face-big-challenges-from-liability/'
  },
  {
    id: 136,
    title: 'Podcast: A World Without Bosses',
    excerpt: 'Explore alternative organizational structures and the future of work in a boss-less environment.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'July 2024',
    url: 'https://proxxy.com/world-without-bosses/'
  },
  {
    id: 137,
    title: 'Podcast: Financial Resilience with Simon Sinek',
    excerpt: 'Simon Sinek shares insights on building financial resilience and sustainable business practices.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'June 2024',
    url: 'https://proxxy.com/financial-resilience-simon-sinek-podcast/'
  },
  {
    id: 138,
    title: 'Watch: Balancing Systems and Creativity When Scaling a Business',
    excerpt: 'Learn how to maintain creativity while implementing systems necessary for business growth and scaling.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'May 2024',
    url: 'https://proxxy.com/balancing-systems-and-creativity-when-scaling-a-business-podcast/'
  },
  {
    id: 139,
    title: 'Watch: Smarter Tax Planning with John Pollock',
    excerpt: 'Tax expert John Pollock shares strategies for smarter tax planning and optimization for SMBs.',
    image: 'https://proxxy.com/wp-content/uploads/2021/04/tax2-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'April 2024',
    url: 'https://proxxy.com/smarter-tax-planning-with-john-pollock/'
  },
  {
    id: 140,
    title: 'Watch: Work Style Assessment',
    excerpt: 'Understand different work styles and how to leverage them for better team performance and collaboration.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'March 2024',
    url: 'https://proxxy.com/work-style-assessment/'
  },
  {
    id: 141,
    title: 'Watch: Client Retention - The Leader\'s List',
    excerpt: 'Proven strategies and tactics for improving client retention and building long-term customer relationships.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'February 2024',
    url: 'https://proxxy.com/client-retention-leaders-list/'
  },
  {
    id: 142,
    title: 'Watch: Agile Practices for SMBs',
    excerpt: 'Learn how to implement agile methodologies in small and medium-sized businesses for greater flexibility.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'January 2024',
    url: 'https://proxxy.com/agile-practices-for-smbs/'
  },
  {
    id: 143,
    title: 'Podcast: Lessons from Netflix on Innovation',
    excerpt: 'Explore how Netflix revolutionized entertainment and what business leaders can learn from their innovation.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'December 2023',
    url: 'https://proxxy.com/netflix-podcast/'
  },
  {
    id: 144,
    title: 'Podcast: Embrace Individuality in the Workplace',
    excerpt: 'Discover why embracing individual differences leads to stronger teams and better business outcomes.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'November 2023',
    url: 'https://proxxy.com/embrace-individuality-podcast/'
  },
  {
    id: 145,
    title: 'Watch: Employee Retention Strategies',
    excerpt: 'Expert insights on retaining top talent and building a workplace culture that keeps employees engaged.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'October 2023',
    url: 'https://proxxy.com/retention-podcast/'
  },
  {
    id: 146,
    title: 'Watch: Executive Enablement',
    excerpt: 'Learn how to enable executives to focus on strategic priorities and high-impact work.',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/pexels-artempodrez-5716037-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'September 2023',
    url: 'https://proxxy.com/executive-enablement/'
  },
  {
    id: 147,
    title: 'Watch: Personal Branding for Leaders',
    excerpt: 'Build a powerful personal brand that enhances your leadership presence and professional influence.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'August 2023',
    url: 'https://proxxy.com/watch-personal-branding/'
  },
  {
    id: 148,
    title: 'Watch: Service Design for SMBs',
    excerpt: 'Apply service design principles to create exceptional customer experiences in your business.',
    image: 'https://proxxy.com/wp-content/uploads/2024/08/25-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'July 2023',
    url: 'https://proxxy.com/service-design-smb/'
  },
  {
    id: 149,
    title: 'Watch: Service Metrics and UX Design',
    excerpt: 'Understanding key service metrics and UX design principles to improve customer satisfaction.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'June 2023',
    url: 'https://proxxy.com/service-metrics-ux-design/'
  },
  {
    id: 150,
    title: 'Watch: The Leader\'s List - Business Operating System',
    excerpt: 'Implement effective business operating systems to drive consistency and scalable growth.',
    image: 'https://proxxy.com/wp-content/uploads/2023/03/Untitled-design-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'May 2023',
    url: 'https://proxxy.com/the-leaders-list-business-operating-system/'
  },
  {
    id: 151,
    title: 'Watch: Data-Driven Decision Making for SMBs',
    excerpt: 'Learn how to leverage data analytics to make better business decisions and drive growth.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'April 2023',
    url: 'https://proxxy.com/data-for-smbs/'
  },
  {
    id: 152,
    title: 'Watch: Employee Benefit Strategies',
    excerpt: 'Strategic approaches to designing employee benefit packages that attract and retain top talent.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'March 2023',
    url: 'https://proxxy.com/employee-benefit-strategies/'
  },
  {
    id: 153,
    title: 'Watch: Employee Engagement with Tony and Bryon',
    excerpt: 'Proxxy founders Tony and Bryon discuss proven strategies for boosting employee engagement.',
    image: 'https://proxxy.com/wp-content/uploads/2021/03/EE_Image-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'February 2023',
    url: 'https://proxxy.com/employee-engagement-tony-bryon/'
  },
  {
    id: 154,
    title: 'Watch: The Hero Trap with Bryon and Logan',
    excerpt: 'Avoid the common pitfall of being the hero in your business and learn to build sustainable systems.',
    image: 'https://proxxy.com/wp-content/uploads/2024/12/Featured-Images-400x250.png',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'January 2023',
    url: 'https://proxxy.com/hero-trap-podcast-with-bryon-logan/'
  },
  {
    id: 155,
    title: 'Watch: The CEO\'s Right Hand',
    excerpt: 'Understanding the critical role of a Chief of Staff as the CEO\'s strategic partner and enabler.',
    image: 'https://proxxy.com/wp-content/uploads/2024/04/pexels-karolina-grabowska-5240146-400x250.jpg',
    category: 'podcasts-videos',
    author: 'Proxxy',
    date: 'December 2022',
    url: 'https://proxxy.com/ceos-right-hand-podcast/'
  },
];

const categories = [
  { name: 'All Content', slug: '', displayName: 'All Content' },
  { name: 'Case Studies', slug: 'case-studies', displayName: 'Case Studies' },
  { name: 'Selling a Business', slug: 'selling-business', displayName: 'Selling a Business' },
  { name: 'Whitepapers', slug: 'whitepapers', displayName: 'Whitepapers' },
  { name: 'Leadership', slug: 'leadership', displayName: 'Leadership Insights' },
  { name: 'Podcasts & Videos', slug: 'podcasts-videos', displayName: 'Podcasts & Videos' },
  { name: 'Management', slug: 'management', displayName: 'Management Strategies' },
  { name: 'AI & Technology', slug: 'technology', displayName: 'AI & Technology' },
  { name: 'Marketing', slug: 'marketing', displayName: 'Marketing Strategies' },
];

export default function Blog() {
  const { category } = useParams();
  const [searchQuery, setSearchQuery] = useState('');

  const currentCategory = categories.find(cat => cat.slug === category) || categories[0];
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = !category || post.category === category;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[30vh] flex items-center justify-center bg-gradient-to-br from-[#3F51B5] via-[#5d6fd3] to-[#000051] text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1920')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#000051]/80" />
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center pt-24 pb-12">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-['Cormorant_Garamond']">
            {currentCategory.displayName}
          </h1>
          <p className="text-lg lg:text-xl text-blue-100 max-w-3xl mx-auto">
            Here's a collection of resources that can help you and your business succeed.
          </p>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="sticky top-20 z-30 bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex overflow-x-auto py-4 gap-4 scrollbar-hide">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.slug ? `/blog/${cat.slug}` : '/blog'}
                className={`px-6 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                  (category === cat.slug || (!category && cat.slug === ''))
                    ? 'bg-gradient-to-r from-[#5d6fd3] to-[#3F51B5] text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3F51B5] focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-xl text-gray-600">No articles found. Try a different search or category.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group"
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1 bg-[#3F51B5] text-white text-xs font-bold rounded-full">
                        {categories.find(c => c.slug === post.category)?.name || 'Article'}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {post.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#3F51B5] transition-colors duration-300 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[#3F51B5] font-semibold group-hover:gap-3 transition-all duration-300">
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#3F51B5] to-[#000051] rounded-3xl shadow-2xl p-12 text-white text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 font-['Cormorant_Garamond']">
              The Leader's List
            </h2>
            <p className="text-blue-100 mb-8">
              Sign up and get the latest SMB insights straight into your inbox.
            </p>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
                />
              </div>
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-300"
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-[#3F51B5] rounded-xl font-bold hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#0d1b5e] text-white">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-['Cormorant_Garamond']">
            Ready To Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our Chiefs of Staff are ready to help you take your executives to the next level.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-[#3F51B5] rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
          >
            Let's Go
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </section>
    </div>
  );
}
