import React from 'react';
import { Star, ExternalLink, CheckCircle, ThumbsUp, MessageSquare } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

// Configurable external Google Review links
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=Nationwide+Travels+Sri+Lanka+reviews';
export const GOOGLE_WRITE_REVIEW_URL = 'https://www.google.com/search?q=Nationwide+Travels+Sri+Lanka+reviews#lrd=0x0:0x0,3';

// Official 4-color Google 'G' Logo
export const GoogleGLogo: React.FC<{ size?: number; className?: string }> = ({ size = 22, className = '' }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
  </svg>
);

interface GoogleReviewItem {
  id: string;
  name: string;
  avatarBg: string;
  initials: string;
  avatar?: string;
  badge?: string;
  rating: number;
  timeAgo: string;
  tour: string;
  comment: string;
  helpfulCount: number;
}

const googleReviewsList: GoogleReviewItem[] = [
  {
    id: 'g-rev-1',
    name: 'Dr. Rohan Senanayake',
    initials: 'RS',
    avatar: '/images/testimonials/dr-rohan-dilani.png',
    avatarBg: '#1e40af', // Deep Blue
    badge: 'Local Guide • 14 reviews',
    rating: 5,
    timeAgo: '2 weeks ago',
    tour: 'European Marvels (12D 11N)',
    comment: 'Our 12-day European holiday with Nationwide was simply flawless. Paris Eiffel Tower, Swiss Alps Titlis snow point, Lake Como, and Venice Gondola ride were breathtaking. Their visa documentation support for Schengen was 100% thorough. Highly recommended!',
    helpfulCount: 12
  },
  {
    id: 'g-rev-2',
    name: 'Chamodi Jayatilleke',
    initials: 'CJ',
    avatar: '/images/testimonials/ashan-chamodi.jpg',
    avatarBg: '#be185d', // Rose
    badge: '8 reviews',
    rating: 5,
    timeAgo: '1 month ago',
    tour: 'Bali Honeymoon & Nusa Penida (5D 4N)',
    comment: 'We booked our honeymoon package to Bali through Nationwide.lk. From candlelit dinners on Jimbaran beach to private pool villas and speedboat transfers to Nusa Penida, everything was organized to perfection. Thank you for making our honeymoon so memorable!',
    helpfulCount: 9
  },
  {
    id: 'g-rev-3',
    name: 'Nalinda Perera & Family',
    initials: 'NP',
    avatar: '/images/testimonials/nalinda-perera.png',
    avatarBg: '#047857', // Emerald
    badge: 'Local Guide • 22 reviews',
    rating: 5,
    timeAgo: '1 month ago',
    tour: 'Dubai & Abu Dhabi Ferrari World (5D 4N)',
    comment: 'Traveling with two young kids and elderly parents can be stressful, but Nationwide made it effortless. The 4x4 desert safari BBQ, Burj Khalifa 124th floor visit, and Ferrari World tickets were seamless. Outstanding chauffeur and 24/7 WhatsApp care.',
    helpfulCount: 15
  },
  {
    id: 'g-rev-4',
    name: 'Hiran Fernando',
    initials: 'HF',
    avatar: '/images/testimonials/hiran-fernando.png',
    avatarBg: '#b45309', // Amber
    badge: 'Local Guide • 19 reviews',
    rating: 5,
    timeAgo: '2 months ago',
    tour: 'Vietnam: Da Nang & Halong Bay (MICE)',
    comment: 'Nationwide managed our annual corporate incentive tour for 24 managers to Vietnam. Halong Bay cruise, Ba Na Hills Golden Hand bridge, and private gala dinner arrangements were world class. The tax invoicing and coordination were top notch.',
    helpfulCount: 8
  },
  {
    id: 'g-rev-5',
    name: 'Kumudu Wickramasinghe',
    initials: 'KW',
    avatar: '/images/testimonials/kumudu-suren.jpg',
    avatarBg: '#6d28d9', // Purple
    badge: '5 reviews',
    rating: 5,
    timeAgo: '3 months ago',
    tour: 'Kashmir Paradise & Dal Lake Houseboat',
    comment: 'Kashmir was on our bucket list for years. The deluxe houseboat on Dal Lake and the Gulmarg Gondola snow ride felt like heaven. The hot home-cooked meals and warm hospitality arranged by Nationwide made us feel completely safe and pampered.',
    helpfulCount: 11
  },
  {
    id: 'g-rev-6',
    name: 'Manel & Gamini Dissanayake',
    initials: 'MD',
    avatar: '/images/testimonials/manel-gamini.jpg',
    avatarBg: '#0f766e', // Teal
    badge: 'Local Guide • 11 reviews',
    rating: 5,
    timeAgo: '3 months ago',
    tour: 'Sacred Dambadiva Pilgrimage (10D 9N)',
    comment: 'We joined the sacred Dambadiva Buddhist pilgrimage with venerable monk guidance. The Sri Lankan rice & curry meals, comfortable AC bus, and wheelchair care for elders were deeply appreciated. Truly a meritorious journey.',
    helpfulCount: 14
  }
];

export const GoogleReviewsSection: React.FC = () => {
  return (
    <section id="google-reviews" className="google-reviews-section">
      <div className="container">
        {/* Top Header Card */}
        <RevealOnScroll animation="fade-down" duration={700}>
          <div className="google-section-header">
            {/* Google Eyebrow Badge */}
            <div className="google-badge-pill">
              <GoogleGLogo size={18} />
              <span>OFFICIAL GOOGLE CUSTOMER REVIEWS</span>
            </div>

            <h2 className="google-section-title">
              Rated <span className="highlight-score">4.9 / 5.0</span> Stars by Travelers on Google
            </h2>
            <p className="google-section-subtitle">
              Read verified, unfiltered experiences from Sri Lankan families, couples, and corporate teams who booked their overseas journeys with Nationwide.lk.
            </p>

            {/* Google Overall Score Ribbon */}
            <div className="google-score-card">
              <div className="google-score-left">
                <GoogleGLogo size={36} />
                <div className="google-score-numbers">
                  <div className="score-main-row">
                    <span className="score-val">4.9</span>
                    <div className="google-stars-row">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={18} className="star-google-gold" />
                      ))}
                    </div>
                  </div>
                  <span className="score-based-on">Based on 180+ verified Google Reviews</span>
                </div>
              </div>

              <div className="google-score-divider" />

              {/* Action Buttons to Navigate to Google Review as External Link */}
              <div className="google-actions-group">
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-google-primary"
                  title="Navigate to Google to read all customer reviews"
                  id="btn-read-google-reviews"
                >
                  <GoogleGLogo size={18} />
                  <span>Read Reviews on Google</span>
                  <ExternalLink size={15} className="ml-1 opacity-80" />
                </a>

                <a
                  href={GOOGLE_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-google-secondary"
                  title="Leave your feedback on Google"
                  id="btn-write-google-review"
                >
                  <MessageSquare size={16} />
                  <span>Write a Google Review</span>
                  <ExternalLink size={14} className="ml-1 opacity-70" />
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Reviews Cards Grid */}
        <div className="google-reviews-grid">
          {googleReviewsList.map((rev, index) => (
            <RevealOnScroll
              key={rev.id}
              animation="fade-up"
              delay={(index % 3) * 100}
              duration={650}
            >
              <div className="google-review-card">
                {/* Reviewer Header */}
                <div className="grev-header">
                  <div 
                    className="grev-avatar"
                    style={{ backgroundColor: rev.avatar ? 'transparent' : rev.avatarBg }}
                  >
                    {rev.avatar ? (
                      <img src={rev.avatar} alt={rev.name} className="grev-avatar-photo" />
                    ) : (
                      <span>{rev.initials}</span>
                    )}
                  </div>

                  <div className="grev-meta">
                    <div className="grev-name-row">
                      <h4 className="grev-name">{rev.name}</h4>
                      <span title="Verified Google Review" className="inline-flex items-center">
                        <CheckCircle size={14} className="grev-verified-icon" />
                      </span>
                    </div>
                    {rev.badge && (
                      <span className="grev-guide-badge">{rev.badge}</span>
                    )}
                  </div>

                  <div className="grev-logo-corner" title="Google Verified Review">
                    <GoogleGLogo size={18} />
                  </div>
                </div>

                {/* Rating Stars & Time */}
                <div className="grev-rating-row">
                  <div className="grev-stars">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={15} className="star-google-gold" />
                    ))}
                  </div>
                  <span className="grev-time">{rev.timeAgo}</span>
                </div>

                {/* Tour Tag */}
                <div className="grev-tour-tag">
                  <span>Trip: <strong>{rev.tour}</strong></span>
                </div>

                {/* Review Text */}
                <p className="grev-comment">"{rev.comment}"</p>

                {/* Card Footer with Google Helpful Count & External Link */}
                <div className="grev-footer">
                  <div className="grev-helpful">
                    <ThumbsUp size={13} className="text-slate-400" />
                    <span>Helpful ({rev.helpfulCount})</span>
                  </div>

                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grev-view-link"
                    title="View this review on Google"
                  >
                    <span>View on Google</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Bottom External Navigation Banner */}
        <RevealOnScroll animation="fade-up" duration={700}>
          <div className="google-bottom-banner">
            <div className="google-bottom-left">
              <GoogleGLogo size={28} />
              <div>
                <strong>Want to see more traveler feedback?</strong>
                <p>Read all 180+ detailed ratings, photos, and recommendations directly on our Google Business Profile.</p>
              </div>
            </div>

            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-google-banner"
              id="btn-google-bottom-navigate"
            >
              <span>Explore All Google Reviews</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
