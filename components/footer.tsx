import React from 'react';
import type { Product } from '../App';
import { GithubIcon, TwitterIcon } from './icons';

interface FooterProps {
    products: Product[];
}

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-slate-400 hover:text-white transition-colors text-sm">
        {children}
    </a>
);

const FooterHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">{children}</h3>
);

export const Footer: React.FC<FooterProps> = ({ products }) => {
    
    const topReviewedProducts = [...products]
        .filter(p => p.status === 'approved')
        .sort((a, b) => b.reviews.length - a.reviews.length)
        .slice(0, 5);

    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                    {/* Column 1: Brand */}
                    <div className="col-span-2 md:col-span-1">
                         <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg p-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                                    <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                            </div>
                            <span className="text-lg font-bold">Realpick</span>
                        </div>
                        <p className="text-slate-400 text-sm">The trusted discovery platform for independent software.</p>
                    </div>

                    {/* Column 2: Categories */}
                    <div>
                        <FooterHeading>Categories</FooterHeading>
                        <div className="flex flex-col space-y-3">
                            <FooterLink href="#">Developer Tools</FooterLink>
                            <FooterLink href="#">AI Tools</FooterLink>
                            <FooterLink href="#">Productivity</FooterLink>
                            <FooterLink href="#">Marketing & Sales</FooterLink>
                            <FooterLink href="#">Design & Creative</FooterLink>
                        </div>
                    </div>

                    {/* Column 3: Top Reviewed */}
                    <div>
                         <FooterHeading>Top Reviewed</FooterHeading>
                         <div className="flex flex-col space-y-3">
                            {topReviewedProducts.map(product => (
                                <FooterLink key={product.id} href={`#`}>{product.name}</FooterLink>
                            ))}
                        </div>
                    </div>
                    
                    {/* Column 4: Company */}
                    <div>
                         <FooterHeading>Company</FooterHeading>
                         <div className="flex flex-col space-y-3">
                            <FooterLink href="#">About</FooterLink>
                            <FooterLink href="#">Blog</FooterLink>
                            <FooterLink href="#">Newsletter</FooterLink>
                             <FooterLink href="#">FAQ</FooterLink>
                             <FooterLink href="#">Contact Us</FooterLink>
                        </div>
                    </div>

                    {/* Column 5: Legal */}
                    <div>
                         <FooterHeading>Legal</FooterHeading>
                         <div className="flex flex-col space-y-3">
                            <FooterLink href="#">Terms of Service</FooterLink>
                            <FooterLink href="#">Privacy Policy</FooterLink>
                             <FooterLink href="#">Cookie Policy</FooterLink>
                        </div>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-sm text-slate-500">&copy; {new Date().getFullYear()} Realpick. All rights reserved.</p>
                    <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                        <a href="#" className="text-slate-500 hover:text-white transition-colors">
                            <TwitterIcon className="w-5 h-5" />
                        </a>
                        <a href="#" className="text-slate-500 hover:text-white transition-colors">
                            <GithubIcon className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
