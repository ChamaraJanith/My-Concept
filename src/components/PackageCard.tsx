import React from 'react';
import { Moon, Star, Users, Info, Sparkles, Play, Calendar } from 'lucide-react';
import type { TourPackage } from '../types';

interface PackageCardProps {
  pkg: TourPackage;
  currency: 'LKR' | 'USD';
  onBookNow: (pkg: TourPackage) => void;
  onViewDetails: (pkg: TourPackage, scrollToItinerary?: boolean) => void;
  onWatchVideo?: (videoId: 'dubai' | 'velankanni') => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  currency,
  onBookNow,
  onViewDetails,
  onWatchVideo
}) => {
  // Exchange rate approximation: 1 USD ≈ 305 LKR
  const formatPrice = (lkrAmount: number) => {
    if (currency === 'USD') {
      const usd = Math.round(lkrAmount / 305);
      return `$${usd.toLocaleString()}`;
    }
    return `LKR ${lkrAmount.toLocaleString()}`;
  };

  const hasPromoVideo = pkg.id === 'india-velankanni-4d3n' || pkg.id.includes('dubai');
  const promoVideoType = pkg.id === 'india-velankanni-4d3n' ? 'velankanni' : 'dubai';

  return (
    <div className="package-card" id={`package-${pkg.id}`}>
      {/* Top Image Container */}
      <div 
        className="package-image-wrap cursor-pointer"
        onClick={() => onViewDetails(pkg, false)}
        title={`View ${pkg.name} Details`}
      >
        <img 
          src={pkg.image} 
          alt={pkg.name} 
          className="package-image" 
          loading="lazy" 
        />
        {pkg.badge && (
          <span className="package-badge-tag">{pkg.badge}</span>
        )}
        <div className="package-rating-badge">
          <Star size={14} className="star-icon-filled" />
          <span>{pkg.rating.toFixed(1)}</span>
          <span className="reviews-count">({pkg.reviewsCount})</span>
        </div>

        {/* Floating Promotional Video Pill if available */}
        {onWatchVideo && hasPromoVideo && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWatchVideo(promoVideoType);
            }}
            className={`package-card-video-pill ${promoVideoType === 'velankanni' ? 'velankanni-pill' : 'dubai-pill'}`}
            title={`Watch ${promoVideoType === 'velankanni' ? 'Velankanni Pilgrimage' : 'Dubai 4K'} Tour Video`}
            id={`card-watch-video-${pkg.id}`}
          >
            <Play size={11} fill="currentColor" />
            <span>Tour Video</span>
          </button>
        )}
      </div>

      {/* Card Content Body */}
      <div className="package-body">
        {/* Travel Period: Open Tag */}
        <div className="package-travel-period-tag">
          <span className="travel-period-dot"></span>
          <Calendar size={12} className="travel-period-icon" />
          <span className="travel-period-label">Travel Period: <strong className="travel-period-open">Open</strong></span>
        </div>

        {/* Title */}
        <h3 
          className="package-title cursor-pointer hover:text-blue-600 transition-colors"
          onClick={() => onViewDetails(pkg, false)}
          title={`View ${pkg.name} Details`}
        >
          {pkg.name}
        </h3>

        {/* Nights & Travelers */}
        <div className="package-meta-row">
          <span className="package-meta-item">
            <Moon size={14} className="package-meta-icon" />
            No of Nights: <strong>{pkg.nights}</strong>
          </span>
          {pkg.minPax && (
            <span className="package-meta-item min-pax-tag">
              <Users size={14} className="package-meta-icon" />
              Min: {pkg.minPax} pax
            </span>
          )}
        </div>

        {/* Price Box */}
        <div className="package-price-box">
          {pkg.showPrice === false || (!pkg.basePriceLKR && !pkg.hasTiers) ? (
            <div className="price-on-request-line">
              <span className="price-label">Package Rate:</span>
              <div className="price-request-badge">
                <Sparkles size={14} className="price-request-sparkle" />
                <span className="price-request-text">Price on Request</span>
              </div>
              <span className="travel-validity-text">Travel Period: Open</span>
            </div>
          ) : pkg.hasTiers && pkg.tier3StarLKR && pkg.tier4StarLKR ? (
            <div className="tiered-prices">
              <div className="tier-line">
                <span className="tier-star">3★ :</span>
                <span className="tier-cost">{formatPrice(pkg.tier3StarLKR)}</span>
              </div>
              <div className="tier-line">
                <span className="tier-star">4★ :</span>
                <span className="tier-cost">{formatPrice(pkg.tier4StarLKR)}</span>
              </div>
            </div>
          ) : (
            <div className="single-price-line">
              <span className="price-label">Cost Per Head:</span>
              <span className="price-value">{formatPrice(pkg.basePriceLKR || 0)}</span>
            </div>
          )}
        </div>

        {/* Highlights Preview */}
        <ul className="package-highlights-list">
          {pkg.highlights.slice(0, 2).map((h, idx) => (
            <li key={idx} className="highlight-item">
              <span className="bullet-dot">•</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Action Buttons Row */}
        <div className="package-actions-row">
          <button
            type="button"
            onClick={() => onBookNow(pkg)}
            className="package-book-btn"
            id={`book-now-${pkg.id}`}
          >
            BOOK NOW
          </button>

          <button
            type="button"
            onClick={() => onViewDetails(pkg, true)}
            className="package-itinerary-btn"
            title="View Day-by-Day Itinerary"
            id={`itinerary-btn-${pkg.id}`}
          >
            <Calendar size={14} />
            <span>Day by Day</span>
          </button>
          
          <button
            type="button"
            onClick={() => onViewDetails(pkg, false)}
            className="package-info-btn"
            title="View Full Tour Details"
            aria-label="View Full Tour Details"
          >
            <Info size={17} />
          </button>
        </div>
      </div>
    </div>
  );
};
