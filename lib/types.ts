
export type BlockType = 'hero' | 'features' | 'pricing' | 'cta' | 'footer';

export interface Block {
    id: string;
    type: BlockType;
    content: Record<string, any>;
}

export const defaultBlocks: Record<BlockType, Block['content']> = {
    hero: {
        title: "Build Your SaaS Faster",
        subtitle: "The ultimate production-ready starter kit for your next big idea.",
        cta: "Get Started",
        subcta: "Learn More"
    },
    features: {
        title: "Everything you need",
        subtitle: "We've got you covered with all the essential features.",
        items: [
            { title: "Analytics", desc: "Track your growth instantly." },
            { title: "Security", desc: "Enterprise-grade protection." },
            { title: "Automation", desc: "Save time with workflows." }
        ]
    },
    pricing: {
        title: "Simple Pricing",
        tiers: [
            { name: "Starter", price: "$29", features: ["1 User", "Basic Analytics"] },
            { name: "Pro", price: "$99", features: ["5 Users", "Advanced Analytics", "Priority Support"] },
            { name: "Enterprise", price: "Custom", features: ["Unlimited", "SLA", "Dedicated Manager"] }
        ]
    },
    cta: {
        title: "Ready to dive in?",
        cta: "Start Free Trial"
    },
    footer: {
        copyright: "© 2024 Landify. All rights reserved."
    }
};
