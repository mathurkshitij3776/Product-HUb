import React, { useState } from 'react';
import { Header } from './components/header';
import { PicksPage } from './components/picks-page';
import { ProductDetailPage } from './components/product-detail-page';
import { AuthForm } from './components/auth-form';
import { SubmitProductPage } from './components/submit-product-page';
import { mockProducts, mockUsers, mockSubscriptions, mockReports, mockDeals, mockAuditLogs } from './lib/mock-data';
import { AdminPage } from './components/admin-page';
import { DealsPage } from './components/deals-page';
import { BuyerDashboardPage } from './components/buyer-dashboard-page';
import { CompanyProfilePage } from './components/company-profile-page';
import { Footer } from './components/footer';


export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: 'user' | 'admin';
}

export interface Review {
  id: string;
  rating: number;
  content: string;
  created_at: string;
  user_id: string;
  product_id: string;
  user: {
    full_name?: string;
    avatar_url?: string;
  };
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  website_url: string;
  logo_url: string;
  vendor_id: string;
  reviews: Review[];
  status: 'pending' | 'approved' | 'rejected';
  launch_date: string;
}

export interface Deal {
  id: string;
  product_id: string;
  description: string;
  discount_code: string;
  expires_at: string;
}

export interface Report {
  id: string;
  created_at: string;
  reason: string;
  product_id: string;
  user_id: string;
}

export interface AuditLog {
    id: string;
    created_at: string;
    actor_id: string;
    action: string;
    details: Record<string, any>;
}

export interface Subscription {
  id: string;
  user_id: string;
  product_id: string;
  expires_at: string;
}


type Page = 'picks' | 'product-detail' | 'submit-product' | 'deals' | 'admin' | 'login' | 'buyer-dashboard' | 'company-profile';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions);
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [deals, setDeals] = useState<Deal[]>(mockDeals);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(mockAuditLogs);
  const [page, setPage] = useState<Page>('picks');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const logAdminAction = (action: string, details: object) => {
    if (!user || user.role !== 'admin') return;
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      created_at: new Date().toISOString(),
      actor_id: user.id,
      action,
      details,
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleLogin = () => {
    // Default to admin for easier testing of new features.
    setUser(mockUsers.find(u => u.role === 'admin')!);
    logAdminAction('ADMIN_LOGIN', { email: mockUsers.find(u => u.role === 'admin')!.email });
    setPage('picks');
  };

  const handleLogout = () => {
    setUser(null);
    setPage('picks');
  };
  
  const handleNavigate = (newPage: Page) => {
    setPage(newPage);
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setPage('product-detail');
  };

  const handleBackToPicks = () => {
    setSelectedProduct(null);
    setPage('picks');
  };

  const handleProductStatusChange = (productId: string, status: 'approved' | 'rejected') => {
      setProducts(products.map(p => p.id === productId ? { ...p, status } : p));
      logAdminAction(status === 'approved' ? 'PRODUCT_APPROVED' : 'PRODUCT_REJECTED', { productId, newStatus: status });
  };

  const handleAddDeal = (dealData: Omit<Deal, 'id'>) => {
      const newDeal: Deal = { ...dealData, id: `deal-${Date.now()}`};
      setDeals(prev => [...prev, newDeal]);
      logAdminAction('DEAL_CREATED', { productId: dealData.product_id, description: dealData.description });
      alert('Deal added successfully!');
  };

  const handleReportAction = (reportId: string, action: 'dismiss' | 'delist') => {
      const report = reports.find(r => r.id === reportId);
      if (!report) return;

      if (action === 'dismiss') {
          setReports(reports.filter(r => r.id !== reportId));
          logAdminAction('REPORT_DISMISSED', { reportId });
      } else if (action === 'delist') {
          setProducts(products.map(p => p.id === report.product_id ? { ...p, status: 'rejected' } : p));
          setReports(reports.filter(r => r.id !== reportId));
          logAdminAction('PRODUCT_DELISTED_VIA_REPORT', { reportId, productId: report.product_id });
      }
  };
  
  const handleReviewSubmitted = (productId: string, newReview: Omit<Review, 'id' | 'user'>) => {
    if (!user) return;

    const reviewWithUser: Review = {
      ...newReview,
      id: `review-${Date.now()}`,
      user: {
        full_name: user.full_name,
        avatar_url: user.avatar_url,
      }
    }
    
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, reviews: [reviewWithUser, ...p.reviews] };
      }
      return p;
    });
    setProducts(updatedProducts);
    
     if (selectedProduct?.id === productId) {
      setSelectedProduct(prev => prev ? { ...prev, reviews: [reviewWithUser, ...prev.reviews] } : null);
    }
  };
  
  const handleProfileUpdate = (updatedUser: { fullName: string, email: string }) => {
    if(!user) return;
    const updatedMockUser = { ...user, full_name: updatedUser.fullName, email: updatedUser.email };
    setUser(updatedMockUser);
    alert("Profile updated successfully!");
    setPage('company-profile');
  };

  const renderPage = () => {
    if (page === 'login') {
        return <AuthForm onLoginSuccess={handleLogin} />
    }
    if (page === 'product-detail' && selectedProduct) {
      return <ProductDetailPage 
        product={selectedProduct} 
        user={user} 
        onBack={handleBackToPicks} 
        onReviewSubmitted={() => handleReviewSubmitted(selectedProduct.id, {
          rating: 5,
          content: 'This is a new review',
          product_id: selectedProduct.id,
          user_id: user!.id,
          created_at: new Date().toISOString(),
        })}
      />;
    }
    if (page === 'submit-product' && user) {
        return <SubmitProductPage user={user} onSubmissionComplete={handleBackToPicks} />
    }
    if (page === 'deals') {
        return <DealsPage deals={deals} products={products} />;
    }
    if (page === 'admin' && user?.role === 'admin') {
        return <AdminPage 
            products={products}
            reports={reports}
            auditLogs={auditLogs}
            onProductStatusChange={handleProductStatusChange}
            onAddDeal={handleAddDeal}
            onReportAction={handleReportAction}
        />;
    }
    if (page === 'buyer-dashboard' && user) {
        const userSubscriptions = subscriptions.filter(s => s.user_id === user.id);
        return <BuyerDashboardPage user={user} subscriptions={userSubscriptions} products={products} onNavigate={handleNavigate} />;
    }
    if (page === 'company-profile' && user) {
        const userProducts = products.filter(p => p.vendor_id === user.id);
        return <CompanyProfilePage user={user} products={userProducts} onProfileUpdate={handleProfileUpdate} />;
    }
    const approvedProducts = products.filter(p => p.status === 'approved');
    return <PicksPage products={approvedProducts} onProductClick={handleProductClick} />;
  };

  return (
    <div className="bg-slate-950 text-white min-h-screen flex flex-col">
      <Header user={user} onLogout={handleLogout} onNavigate={handleNavigate} />
      <main className="container mx-auto px-4 py-8 flex-grow">
        {renderPage()}
      </main>
      <Footer products={products} />
    </div>
  );
}

export default App;