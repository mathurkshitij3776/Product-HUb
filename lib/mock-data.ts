import type { User, Product, Review, Deal, Subscription, Report, AuditLog } from '../App';

const today = new Date();
const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(today.getDate() - 2);

export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'admin@example.com',
    full_name: 'Sara Doe',
    avatar_url: 'https://i.pravatar.cc/150?u=sara.doe@example.com',
    role: 'admin',
  },
  {
    id: 'user-2',
    email: 'jane.doe@example.com',
    full_name: 'Jane Doe',
    avatar_url: 'https://i.pravatar.cc/150?u=jane.doe@example.com',
    role: 'user',
  },
   {
    id: 'user-3',
    email: 'john.smith@example.com',
    full_name: 'John Smith',
    avatar_url: 'https://i.pravatar.cc/150?u=john.smith@example.com',
    role: 'user',
  },
];

export const mockReviews: Review[] = [
    {
        id: 'review-1',
        rating: 5,
        content: "Absolutely revolutionary. Has completely changed my workflow for the better. Highly recommended!",
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
        user_id: 'user-2',
        product_id: 'prod-1',
        user: {
            full_name: 'Jane Doe',
            avatar_url: 'https://i.pravatar.cc/150?u=jane.doe@example.com',
        }
    },
    {
        id: 'review-2',
        rating: 4,
        content: "Solid tool, has a few rough edges but the core functionality is excellent. Looking forward to future updates.",
        created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), // 5 days ago
        user_id: 'user-3',
        product_id: 'prod-1',
        user: {
            full_name: 'John Smith',
            avatar_url: 'https://i.pravatar.cc/150?u=john.smith@example.com',
        }
    },
    {
        id: 'review-3',
        rating: 5,
        content: "The best design tool I've used in years. It's intuitive, powerful, and beautiful.",
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
        user_id: 'user-3',
        product_id: 'prod-2',
        user: {
            full_name: 'John Smith',
            avatar_url: 'https://i.pravatar.cc/150?u=john.smith@example.com',
        }
    }
];


export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Code-Pilot AI',
    slug: 'code-pilot-ai',
    description: 'An AI-powered pair programmer that helps you write better code, faster. Integrated directly into your IDE.',
    website_url: 'https://example.com/codepilot',
    logo_url: 'https://placehold.co/100x100/1E293B/FFFFFF/png?text=CPAI',
    vendor_id: 'user-1',
    status: 'approved',
    reviews: mockReviews.filter(r => r.product_id === 'prod-1'),
    launch_date: today.toISOString().split('T')[0],
  },
  {
    id: 'prod-2',
    name: 'DesignSphere',
    slug: 'designsphere',
    description: 'A collaborative design platform for modern teams. Create, prototype, and get feedback all in one place.',
    website_url: 'https://example.com/designsphere',
    logo_url: 'https://placehold.co/100x100/4F46E5/FFFFFF/png?text=DS',
    vendor_id: 'user-1',
    status: 'approved',
    reviews: mockReviews.filter(r => r.product_id === 'prod-2'),
    launch_date: yesterday.toISOString().split('T')[0],
  },
  {
    id: 'prod-3',
    name: 'DataWeave',
    slug: 'dataweave',
    description: 'No-code data analytics and visualization. Turn complex datasets into actionable insights effortlessly.',
    website_url: 'https://example.com/dataweave',
    logo_url: 'https://placehold.co/100x100/059669/FFFFFF/png?text=DW',
    vendor_id: 'user-3',
    status: 'approved',
    reviews: [],
    launch_date: twoDaysAgo.toISOString().split('T')[0],
  },
  {
    id: 'prod-4',
    name: 'InboxZero',
    slug: 'inboxzero',
    description: 'The intelligent email client that helps you stay on top of your communication and reach peak productivity.',
    website_url: 'https://example.com/inboxzero',
    logo_url: 'https://placehold.co/100x100/DB2777/FFFFFF/png?text=IZ',
    vendor_id: 'user-3',
    status: 'pending',
    reviews: [],
    launch_date: today.toISOString().split('T')[0],
  },
  {
    id: 'prod-5',
    name: 'SynthFlow',
    slug: 'synthflow',
    description: 'Create production-quality voiceovers and audio content with hyper-realistic AI voices.',
    website_url: 'https://example.com/synthflow',
    logo_url: 'https://placehold.co/100x100/F59E0B/FFFFFF/png?text=SF',
    vendor_id: 'user-2',
    status: 'pending',
    reviews: [],
    launch_date: today.toISOString().split('T')[0],
  }
];

export const mockDeals: Deal[] = [
  {
    id: 'deal-1',
    product_id: 'prod-1',
    description: '50% off for the first 3 months on the Pro Plan.',
    discount_code: 'AIHALF',
    expires_at: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
  },
  {
    id: 'deal-2',
    product_id: 'prod-2',
    description: 'Get a lifetime deal for just $99.',
    discount_code: 'DESIGN4LIFE',
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
  }
];

export const mockReports: Report[] = [
    {
        id: 'report-1',
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        reason: 'The website link for this product is broken and leads to a 404 page.',
        product_id: 'prod-3', // DataWeave
        user_id: 'user-2' // Jane Doe
    },
    {
        id: 'report-2',
        created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        reason: 'This product appears to be an exact copy of another existing tool and does not offer any new functionality. It might be a scam.',
        product_id: 'prod-4', // InboxZero
        user_id: 'user-3' // John Smith
    }
];

export const mockAuditLogs: AuditLog[] = [
    {
        id: 'log-1',
        created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        actor_id: 'user-1',
        action: 'ADMIN_LOGIN',
        details: { email: 'admin@example.com', ip_address: '192.168.1.1' }
    },
    {
        id: 'log-2',
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        actor_id: 'user-3',
        action: 'PRODUCT_SUBMITTED',
        details: { productId: 'prod-4', productName: 'InboxZero' }
    }
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub-1',
    user_id: 'user-2', // Jane Doe
    product_id: 'prod-1', // Code-Pilot AI
    expires_at: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 days from now
  },
  {
    id: 'sub-2',
    user_id: 'user-2', // Jane Doe
    product_id: 'prod-3', // DataWeave
    expires_at: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days from now
  },
  {
    id: 'sub-3',
    user_id: 'user-1', // Admin User
    product_id: 'prod-3', // DataWeave
    expires_at: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year from now
  }
];