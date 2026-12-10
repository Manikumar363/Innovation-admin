import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  History,
  ArrowUpRight,
  RefreshCw,
  FileText,
  Clock,
  FileSpreadsheet,
  MessageSquare,
  ShoppingBag,
  Award,
} from 'lucide-react';
import { DashboardLayout } from '../components/ui/dashboard-layout';
import { getStoredUserData } from '../lib/api';
import { quoteService } from '../services/quoteService';
import { enquiryService } from '../services/enquiryService';
import { cmsService } from '../services/cmsService';

interface LiveActivityItem {
  id: string;
  actor: string;
  subtitle: string;
  action: string;
  target: string;
  createdAt: string;
  status: string;
  category: 'quote' | 'enquiry' | 'cms';
  href: string;
}

interface DashboardStatsState {
  quotesTotal: number;
  quotesPending: number;
  enquiriesTotal: number;
  enquiriesPending: number;
  productsTotal: number;
  certificatesTotal: number;
}

const formatRelativeTime = (isoDate: string): string => {
  const ts = new Date(isoDate).getTime();
  if (Number.isNaN(ts)) return 'Recently';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? '' : 's'} ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} hour${diffHr === 1 ? '' : 's'} ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  return new Date(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const DashboardPage: React.FC = () => {
  const [activities, setActivities] = useState<LiveActivityItem[]>([]);
  const [stats, setStats] = useState<DashboardStatsState>({
    quotesTotal: 0,
    quotesPending: 0,
    enquiriesTotal: 0,
    enquiriesPending: 0,
    productsTotal: 0,
    certificatesTotal: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [userName] = useState<string>(() => {
    const user = getStoredUserData();
    if (!user) return 'Innovator Admin';
    const name =
      user.fullName ||
      user.name ||
      (user.firstName ? `${user.firstName} ${user.lastName || ''}`.trim() : '');
    return name || 'Innovator Admin';
  });

  const loadDashboardData = useCallback(async (silent = false) => {
    if (silent) setIsRefreshing(true);
    else setLoading(true);

    try {
      const [quotesRes, enquiriesRes, shopRes, certsRes, brandsRes] = await Promise.allSettled([
        quoteService.getQuotes({ limit: 5 }),
        enquiryService.getEnquiries({ limit: 5 }),
        cmsService.getCmsShop(),
        cmsService.getCertificates(),
        cmsService.getCmsBrands(),
      ]);

      const nextStats: DashboardStatsState = {
        quotesTotal: 0,
        quotesPending: 0,
        enquiriesTotal: 0,
        enquiriesPending: 0,
        productsTotal: 0,
        certificatesTotal: 0,
      };
      const feed: LiveActivityItem[] = [];

      if (quotesRes.status === 'fulfilled') {
        nextStats.quotesTotal = quotesRes.value.stats?.all ?? quotesRes.value.total ?? 0;
        nextStats.quotesPending = quotesRes.value.stats?.pending ?? 0;
        for (const q of quotesRes.value.data || []) {
          feed.push({
            id: `quote-${q._id}`,
            actor: q.fullName,
            subtitle: q.institution || q.companyName || q.email || q.businessEmail,
            action: `requested a quote (Qty: ${q.quantity || 1}) for`,
            target: q.productName || 'General Inquiry',
            createdAt: q.createdAt,
            status: q.status,
            category: 'quote',
            href: '/quotes',
          });
        }
      }

      if (enquiriesRes.status === 'fulfilled') {
        nextStats.enquiriesTotal = enquiriesRes.value.stats?.all ?? enquiriesRes.value.total ?? 0;
        nextStats.enquiriesPending = enquiriesRes.value.stats?.pending ?? 0;
        for (const enq of enquiriesRes.value.data || []) {
          feed.push({
            id: `enquiry-${enq._id}`,
            actor: enq.fullName,
            subtitle: enq.company || enq.email,
            action: `submitted a ${enq.enquiryType || 'General'} enquiry regarding`,
            target: enq.subject,
            createdAt: enq.createdAt,
            status: enq.status,
            category: 'enquiry',
            href: '/enquiries',
          });
        }
      }

      if (shopRes.status === 'fulfilled') {
        nextStats.productsTotal =
          shopRes.value.totalProducts ?? shopRes.value.headerSection?.products?.length ?? 0;
        if (shopRes.value.updatedAt) {
          feed.push({
            id: 'cms-shop-update',
            actor: 'Shop Catalog',
            subtitle: `${nextStats.productsTotal} product${nextStats.productsTotal === 1 ? '' : 's'}`,
            action: 'last updated in',
            target: 'Products / Shop',
            createdAt: shopRes.value.updatedAt,
            status: 'updated',
            category: 'cms',
            href: '/shop',
          });
        }
      }

      if (certsRes.status === 'fulfilled') {
        nextStats.certificatesTotal = certsRes.value.certificates?.length ?? 0;
        if (certsRes.value.updatedAt) {
          feed.push({
            id: 'cms-certs-update',
            actor: 'Certificates CMS',
            subtitle: `${nextStats.certificatesTotal} certificate${nextStats.certificatesTotal === 1 ? '' : 's'}`,
            action: 'last updated in',
            target: 'Certificates Section',
            createdAt: certsRes.value.updatedAt,
            status: 'updated',
            category: 'cms',
            href: '/certificates',
          });
        }
      }

      if (brandsRes.status === 'fulfilled' && brandsRes.value.updatedAt) {
        const brandCount = brandsRes.value.brands?.length ?? 0;
        feed.push({
          id: 'cms-brands-update',
          actor: 'Brands CMS',
          subtitle: `${brandCount} brand${brandCount === 1 ? '' : 's'}`,
          action: 'last updated in',
          target: 'Trusted Brands & Partners',
          createdAt: brandsRes.value.updatedAt,
          status: 'updated',
          category: 'cms',
          href: '/cms',
        });
      }

      feed.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setStats(nextStats);
      setActivities(feed.slice(0, 10));
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Innovator Group Admin panel';
    const timer = setTimeout(() => {
      loadDashboardData();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadDashboardData]);

  const renderBadge = (item: LiveActivityItem) => {
    if (item.category === 'cms') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[10px] font-semibold">
          CMS Updated
        </span>
      );
    }

    switch (item.status) {
      case 'completed':
      case 'resolved':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 text-[10px] font-semibold capitalize">
            {item.status}
          </span>
        );
      case 'in_review':
      case 'contacted':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/25 text-[10px] font-semibold">
            {item.status === 'in_review' ? 'In Review' : 'Contacted'}
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 border border-rose-500/25 text-[10px] font-semibold">
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/25 text-[10px] font-semibold">
            Pending
          </span>
        );
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8 max-w-5xl mx-auto pb-12">
        {/* ==================== WELCOME MESSAGE ==================== */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#14112E] via-[#100d28] to-[#0a071f] border border-white/10 p-6 sm:p-10 shadow-2xl">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#F68E2D]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>All Systems Operational</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Welcome back, {userName} 👋
              </h1>

              <p className="text-xs sm:text-sm text-white/60 max-w-2xl leading-relaxed">
                Welcome to the Innovator Group Central Administration Portal. Monitor live quote requests, customer enquiries, and CMS updates.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/cms"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F68E2D] hover:bg-[#e28124] text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-[#F68E2D]/20 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Manage CMS</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* ==================== LIVE OVERVIEW STATS ==================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            to="/quotes"
            className="p-4 rounded-2xl bg-[#14112E] border border-white/10 hover:border-[#F68E2D]/40 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/60">Quote Requests</span>
              <div className="w-8 h-8 rounded-xl bg-[#F68E2D]/10 border border-[#F68E2D]/20 flex items-center justify-center text-[#F68E2D]">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-2 group-hover:text-[#F68E2D] transition-colors">
              {stats.quotesTotal}
            </div>
            <span className="text-[11px] text-amber-400/80">
              {stats.quotesPending} pending review
            </span>
          </Link>

          <Link
            to="/enquiries"
            className="p-4 rounded-2xl bg-[#14112E] border border-white/10 hover:border-blue-500/40 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/60">Enquiries</span>
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <MessageSquare className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-2 group-hover:text-blue-400 transition-colors">
              {stats.enquiriesTotal}
            </div>
            <span className="text-[11px] text-blue-300/80">
              {stats.enquiriesPending} pending review
            </span>
          </Link>

          <Link
            to="/shop"
            className="p-4 rounded-2xl bg-[#14112E] border border-white/10 hover:border-emerald-500/40 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/60">Shop Products</span>
              <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-2 group-hover:text-emerald-400 transition-colors">
              {stats.productsTotal}
            </div>
            <span className="text-[11px] text-white/40">Active catalog items</span>
          </Link>

          <Link
            to="/certificates"
            className="p-4 rounded-2xl bg-[#14112E] border border-white/10 hover:border-purple-500/40 transition-all group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-white/60">Certificates</span>
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-white mt-2 group-hover:text-purple-400 transition-colors">
              {stats.certificatesTotal}
            </div>
            <span className="text-[11px] text-white/40">Published accreditations</span>
          </Link>
        </div>

        {/* ==================== RECENT LIVE UPDATES ==================== */}
        <div className="rounded-3xl bg-[#14112E] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F68E2D]/10 border border-[#F68E2D]/20 flex items-center justify-center text-[#F68E2D]">
                <History className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white">Recent Updates</h2>
                <p className="text-xs text-white/50">
                  Live feed of incoming quote requests, customer enquiries, and CMS updates
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => loadDashboardData(true)}
              disabled={isRefreshing || loading}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/70 hover:text-white transition-all cursor-pointer disabled:opacity-50"
              title="Refresh Updates"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#F68E2D]' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="py-10 flex flex-col items-center justify-center gap-2 text-white/50 text-xs">
              <RefreshCw className="w-6 h-6 text-[#F68E2D] animate-spin" />
              <span>Loading live updates...</span>
            </div>
          ) : activities.length === 0 ? (
            <div className="py-10 text-center text-xs text-white/50">
              No recent quote requests, enquiries, or CMS updates recorded yet.
            </div>
          ) : (
            <div className="space-y-3">
              {activities.map((item) => (
                <Link
                  key={item.id}
                  to={item.href}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-white/15 transition-all"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs sm:text-sm text-white font-medium leading-relaxed break-words">
                      <span className="font-bold text-white">{item.actor} </span>
                      <span className="text-white/70">{item.action} </span>
                      <span className="font-semibold text-[#F68E2D]">{item.target}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-white/40 text-[11px] min-w-0">
                      <span className="break-all">{item.subtitle}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <Clock className="w-3 h-3" />
                        {formatRelativeTime(item.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="sm:self-center shrink-0">
                    {renderBadge(item)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
