import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Users, 
  Search, 
  Heart, 
  MessageSquare, 
  Share2, 
  Plus, 
  Image, 
  BookOpen, 
  Flame, 
  ChevronRight, 
  Send 
} from 'lucide-react';

const Community = () => {
  const { 
    posts, 
    toggleLikePost, 
    addCommentToPost, 
    createNewPost,
    user 
  } = useContext(AppContext);

  // Tab state between Feed and Articles
  const [communityTab, setCommunityTab] = useState('feed');

  // Create Post States
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTag, setNewPostTag] = useState('Fitness');
  const [newPostImageOption, setNewPostImageOption] = useState(0);

  const mockPostImages = [
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600'
  ];

  // Articles Database
  const articles = [
    {
      id: 1,
      title: "The Science of Progressive Overload in Muscle Hypertrophy",
      category: "Muscle Gain",
      author: "Dr. Ryan Fowler (Ph.D. Sports Science)",
      readTime: "6 min read",
      likes: 128,
      comments: 14,
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400",
      tags: ["Hypertrophy", "Strength", "Science"],
      summary: "Understand the biochemical mechanisms behind muscle tear and cell expansion, and how progressive overload targets specific motor units for growth."
    },
    {
      id: 2,
      title: "Active Hydration & High-Volume Training Adjustments",
      category: "Fitness",
      author: "Viktor Vance (IFBB Pro)",
      readTime: "4 min read",
      likes: 95,
      comments: 8,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400",
      tags: ["Hydration", "Fatigue", "Volume"],
      summary: "Water is the vital fluid that maintains cellular pump integrity. Learn the exact timing structure for hydration pre, intra, and post training."
    },
    {
      id: 3,
      title: "Anabolic Micronutrition: Fueling Muscle Hypertrophy",
      category: "Nutrition",
      author: "Sarah Flex (Sports Dietitian)",
      readTime: "8 min read",
      likes: 215,
      comments: 32,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400",
      tags: ["Nutrition", "Macros", "MealPrep"],
      summary: "Protein gets all the credit, but essential fats and slow-digesting carbs are what stabilize testosterone and keep ATP cycles charged."
    },
    {
      id: 4,
      title: "Yoga for Athletes: Enhancing Flex and Joint Longevity",
      category: "Yoga",
      author: "Elena Rostova (Yoga Expert)",
      readTime: "5 min read",
      likes: 74,
      comments: 4,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400",
      tags: ["Yoga", "Mobility", "Recovery"],
      summary: "Strength without flexibility leads to injury. Learn five critical yoga poses that unlock tight hip flexors and improve squat depth."
    },
    {
      id: 5,
      title: "Ketogenic Diet Protocols: Managing Insulin for Fat Loss",
      category: "Weight Loss",
      author: "Marcus Carter (Apex Head Coach)",
      readTime: "7 min read",
      likes: 142,
      comments: 19,
      image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=400",
      tags: ["Keto", "FatLoss", "Insulin"],
      summary: "A deep dive into cellular ketosis. How to shift your body from glycolytic to lipolytic energy systems without sacrificing heavy training capacity."
    },
    {
      id: 6,
      title: "Mindset Over Muscle: Cognitive Resilience in Bodybuilding",
      category: "Mental Health",
      author: "Dr. David Goggins Jr.",
      readTime: "5 min read",
      likes: 310,
      comments: 45,
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400",
      tags: ["Mindset", "Resilience", "MentalHealth"],
      summary: "When failures pile up, it is not the limbs that collapse, but the willpower. Train your mind to thrive under stress and break plateaus."
    }
  ];

  // Articles search states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Comments Input States
  const [activeCommentsPostId, setActiveCommentsPostId] = useState(null);
  const [commentText, setCommentText] = useState('');

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    createNewPost(newPostContent, newPostTag, mockPostImages[newPostImageOption]);
    setNewPostContent('');
    // Randomize next image
    setNewPostImageOption((newPostImageOption + 1) % mockPostImages.length);
  };

  const handleCommentSubmit = (postId) => {
    if (!commentText.trim()) return;
    addCommentToPost(postId, commentText);
    setCommentText('');
  };

  // Filter articles based on category and search query
  const filteredArticles = articles.filter(art => {
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articles[0]; // First is featured

  return (
    <div className="community-page container section-padding">
      
      {/* Header */}
      <div className="page-header text-center animate-fade-in">
        <span className="badge badge-primary">Apex Network</span>
        <h1 className="heading-bebas page-title">COMMUNITY & ATHLETE INSIGHTS</h1>
        <p className="section-subtitle">Connect with other elite trainees, publish your lifting milestones, and review expert guides on training & recovery.</p>
      </div>

      {/* Navigation tabs between Feed and Articles */}
      <div className="community-tabs-nav">
        <button 
          onClick={() => setCommunityTab('feed')} 
          className={`community-tab-btn ${communityTab === 'feed' ? 'active' : ''}`}
        >
          <Users size={16} /> Athlete Feed
        </button>
        <button 
          onClick={() => setCommunityTab('articles')} 
          className={`community-tab-btn ${communityTab === 'articles' ? 'active' : ''}`}
        >
          <BookOpen size={16} /> Articles & Blogs
        </button>
      </div>

      {communityTab === 'feed' ? (
        /* ==========================================
           COMMUNITY ATHLETE FEED
           ========================================== */
        <div className="feed-layout">
          
          {/* Left Column: Create Post & Posts Feed */}
          <div className="feed-main-col">
            
            {/* Create Post Card */}
            <div className="glass-panel create-post-card">
              <h3 className="heading-bebas text-primary mb-3">SHARE A WORKOUT ENTRY</h3>
              <form onSubmit={handlePostSubmit}>
                <textarea 
                  className="input-field post-textarea" 
                  rows="3" 
                  placeholder="What did you lift today? Share goals, weights, or macro recipes..." 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  required
                ></textarea>

                <div className="create-post-actions">
                  <div className="post-options-row">
                    {/* Tag Selection */}
                    <div className="post-option-item">
                      <span className="form-label mini">Category:</span>
                      <select 
                        className="input-field tag-select-sm" 
                        value={newPostTag} 
                        onChange={(e) => setNewPostTag(e.target.value)}
                      >
                        <option value="Fitness">Fitness</option>
                        <option value="Nutrition">Nutrition</option>
                        <option value="Yoga">Yoga</option>
                        <option value="Weight Loss">Weight Loss</option>
                        <option value="Muscle Gain">Muscle Gain</option>
                        <option value="Mental Health">Mental Health</option>
                      </select>
                    </div>

                    {/* Image Preview Choice */}
                    <div className="post-option-item">
                      <span className="form-label mini">Attach Demo:</span>
                      <div className="post-image-previews">
                        {mockPostImages.map((img, idx) => (
                          <button 
                            key={idx} 
                            type="button" 
                            onClick={() => setNewPostImageOption(idx)}
                            className={`mini-img-preview-btn ${newPostImageOption === idx ? 'active' : ''}`}
                          >
                            <img src={img} alt="Post option" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-sm">
                    Publish Entry <Plus size={14} />
                  </button>
                </div>
              </form>
            </div>

            {/* Social Posts Feed */}
            <div className="posts-feed-list">
              {posts.map((post) => (
                <div key={post.id} className="post-card glass-panel">
                  {/* Post Header */}
                  <div className="post-header">
                    <img src={post.avatar} alt={post.author} className="post-avatar-img" />
                    <div>
                      <h4 className="post-author-name">{post.author}</h4>
                      <span className="post-timestamp">{post.time}</span>
                    </div>
                  </div>

                  {/* Post Caption */}
                  <p className="post-content-text">{post.content}</p>

                  {/* Post Image */}
                  {post.image && (
                    <div className="post-image-wrapper">
                      <img src={post.image} alt="Workout Post Media" className="post-media-img" />
                    </div>
                  )}

                  {/* Action row (Likes / comments count) */}
                  <div className="post-stats-row">
                    <button 
                      onClick={() => toggleLikePost(post.id)} 
                      className={`post-stat-btn ${post.isLiked ? 'liked text-primary' : 'text-muted'}`}
                    >
                      <Heart size={18} fill={post.isLiked ? 'var(--primary)' : 'none'} />
                      <span>{post.likes} Likes</span>
                    </button>
                    
                    <button 
                      onClick={() => setActiveCommentsPostId(activeCommentsPostId === post.id ? null : post.id)} 
                      className="post-stat-btn text-muted"
                    >
                      <MessageSquare size={18} />
                      <span>{post.comments.length} Comments</span>
                    </button>

                    <button 
                      onClick={() => alert('Link copied to clipboard! Share it with your friends.')} 
                      className="post-stat-btn text-muted ml-auto"
                    >
                      <Share2 size={16} />
                      <span>Share</span>
                    </button>
                  </div>

                  {/* Comments Drawer (Expandable) */}
                  {activeCommentsPostId === post.id && (
                    <div className="post-comments-drawer glass-panel mt-3">
                      <h4 className="heading-bebas text-muted mb-2">COMMENTS</h4>
                      
                      <div className="comments-list-box">
                        {post.comments.length === 0 ? (
                          <p className="no-comments-text text-muted">No comments yet. Write the first one!</p>
                        ) : (
                          post.comments.map((c, cIdx) => (
                            <div key={cIdx} className="comment-item">
                              <strong className="comment-author">{c.author}: </strong>
                              <span className="comment-content">{c.content}</span>
                            </div>
                          ))
                        )}
                      </div>

                      <div className="write-comment-row mt-2">
                        <input 
                          type="text" 
                          placeholder="Write a comment..." 
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          className="input-field comment-input-sm"
                          onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                        />
                        <button 
                          onClick={() => handleCommentSubmit(post.id)} 
                          className="btn btn-primary btn-icon-only comment-btn-sm"
                        >
                          <Send size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Trending tags & Guidelines */}
          <div className="feed-sidebar-col">
            
            {/* Community Info Card */}
            <div className="glass-panel feed-rules-card">
              <h3 className="heading-bebas text-gradient"><Flame size={16} /> COMMUNITY PROTOCOL</h3>
              <ul className="rules-list text-muted">
                <li>💪 Post strictly gym, yoga, nutrition, and recovery content.</li>
                <li>🎯 Support other athletes in their strength development.</li>
                <li>🚫 No commercial advertising or spam links.</li>
              </ul>
            </div>

            {/* Trending tags card */}
            <div className="glass-panel trending-tags-card">
              <h3 className="heading-bebas">TRENDING ISSUES</h3>
              <div className="tags-list">
                <span className="badge badge-primary">#deadliftpb</span>
                <span className="badge badge-primary">#macroprep</span>
                <span className="badge badge-primary">#hiitconditioning</span>
                <span className="badge badge-primary">#apexathletics</span>
                <span className="badge badge-primary">#yogamobility</span>
              </div>
            </div>

          </div>

        </div>
      ) : (
        /* ==========================================
           ARTICLES & RESEARCH BLOGS
           ========================================== */
        <div className="articles-layout">
          
          {/* Featured Article Banner */}
          <div className="featured-article-card glass-panel">
            <div className="feat-img-wrapper">
              <img src={featuredArticle.image} alt={featuredArticle.title} className="feat-img" />
            </div>
            <div className="feat-content">
              <span className="badge badge-primary">Featured Article</span>
              <h2 className="heading-bebas text-gradient">{featuredArticle.title}</h2>
              <p className="feat-author">By {featuredArticle.author} • {featuredArticle.readTime}</p>
              <p className="feat-summary text-muted">{featuredArticle.summary}</p>
              <div className="feat-footer">
                <div className="feat-tags">
                  {featuredArticle.tags.map((t, idx) => (
                    <span key={idx} className="badge badge-secondary">#{t}</span>
                  ))}
                </div>
                <button onClick={() => alert(`Redirecting to article: ${featuredArticle.title}`)} className="btn btn-primary btn-sm">
                  Read Article <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Search and Category Filters */}
          <div className="articles-filter-panel glass-panel">
            <div className="search-bar-wrapper">
              <Search className="search-icon" size={18} />
              <input 
                type="text" 
                placeholder="Search articles by title, description, or tag..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field search-input"
              />
            </div>

            <div className="category-filters-row">
              {['All', 'Fitness', 'Yoga', 'Nutrition', 'Weight Loss', 'Muscle Gain', 'Mental Health'].map((cat, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setSelectedCategory(cat)}
                  className={`cat-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles list grid */}
          <div className="grid-responsive articles-grid">
            {filteredArticles.map((art) => (
              <div key={art.id} className="article-card glass-panel">
                <div className="art-thumb-wrapper">
                  <img src={art.image} alt={art.title} className="art-thumb" />
                  <span className="art-category-badge badge badge-primary">{art.category}</span>
                </div>
                <div className="art-content">
                  <h3 className="art-title">{art.title}</h3>
                  <span className="art-author text-muted">By {art.author}</span>
                  <p className="art-summary text-muted">{art.summary.substring(0, 100)}...</p>
                  
                  <div className="art-footer mt-auto">
                    <span className="art-readtime text-muted">{art.readTime}</span>
                    <button 
                      onClick={() => alert(`Launching full article reader: "${art.title}"`)} 
                      className="btn btn-secondary btn-sm"
                    >
                      Read
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};

export default Community;
