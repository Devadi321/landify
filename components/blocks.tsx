
import { Block } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Check, ArrowRight } from "lucide-react";

export const HeroBlock = ({ content }: { content: any }) => (
    <div className="py-20 px-6 text-center bg-white dark:bg-slate-950">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900 dark:text-white">
            {content.title}
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            {content.subtitle}
        </p>
        <div className="flex gap-4 justify-center">
            <Button size="lg">{content.cta}</Button>
            <Button size="lg" variant="outline">{content.subcta}</Button>
        </div>
    </div>
);

export const FeaturesBlock = ({ content }: { content: any }) => (
    <div className="py-20 px-6 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">{content.title}</h2>
                <p className="text-slate-600 dark:text-slate-400">{content.subtitle}</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                {content.items.map((item: any, i: number) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-sm border border-slate-100 dark:border-slate-700">
                        <div className="h-10 w-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center mb-4">
                            <Check className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                        <p className="text-slate-600 dark:text-slate-400">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export const PricingBlock = ({ content }: { content: any }) => (
    <div className="py-20 px-6 bg-white dark:bg-slate-950">
        <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">{content.title}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {content.tiers.map((tier: any, i: number) => (
                    <Card key={i} className="flex flex-col">
                        <CardHeader>
                            <CardTitle>{tier.name}</CardTitle>
                            <CardDescription>Perfect for growing teams</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="text-3xl font-bold mb-6">{tier.price}</div>
                            <ul className="space-y-3">
                                {tier.features.map((feat: string, j: number) => (
                                    <li key={j} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                                        <Check className="w-4 h-4 text-green-500" />
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">Choose Plan</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    </div>
);

export const CtaBlock = ({ content }: { content: any }) => (
    <div className="py-20 px-6 bg-indigo-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">{content.title}</h2>
        <Button size="lg" variant="secondary" className="gap-2">
            {content.cta} <ArrowRight className="w-4 h-4" />
        </Button>
    </div>
);

export const FooterBlock = ({ content }: { content: any }) => (
    <div className="py-8 px-6 bg-slate-900 text-slate-400 text-center text-sm">
        <p>{content.copyright}</p>
    </div>
);

export const BlockRenderer = ({ block }: { block: Block }) => {
    switch (block.type) {
        case 'hero': return <HeroBlock content={block.content} />;
        case 'features': return <FeaturesBlock content={block.content} />;
        case 'pricing': return <PricingBlock content={block.content} />;
        case 'cta': return <CtaBlock content={block.content} />;
        case 'footer': return <FooterBlock content={block.content} />;
        default: return null;
    }
};
