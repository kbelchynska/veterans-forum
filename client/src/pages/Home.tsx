import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Post, Category, PostsResponse } from '../types';
import { postsApi, categoriesApi } from '../services/api';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const POSTS_PER_PAGE = 8;

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const selectedCategory = searchParams.get('category') || '';
  const searchQuery = searchParams.get('search') || '';

  const fetchCategories = async () => {
    try {
      const res = await categoriesApi.getAll();
      setCategories(res.data);
    } catch {
      // silently fail
    } finally {
      setCategoriesLoading(false);
    }
  };

  const fetchPosts = useCallback(async (page: number, category: string, search: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await postsApi.getAll({
        page,
        limit: POSTS_PER_PAGE,
        category: category || undefined,
        search: search || undefined,
      });
      const data: PostsResponse = res.data;
      setPosts(data.posts);
      setTotalPosts(data.total);
      setTotalPages(data.pages);
    } catch {
      setError(t.home.posts.loadError);
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const page = parseInt(searchParams.get('page') || '1', 10);
    setCurrentPage(page);
    fetchPosts(page, selectedCategory, searchQuery);
  }, [searchParams, fetchPosts, selectedCategory, searchQuery]);

  const handleCategoryClick = (slug: string) => {
    const params: Record<string, string> = { page: '1' };
    if (slug) params.category = slug;
    if (searchQuery) params.search = searchQuery;
    setSearchParams(params);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string> = { page: '1' };
    if (selectedCategory) params.category = selectedCategory;
    if (searchInput.trim()) params.search = searchInput.trim();
    setSearchParams(params);
  };

  const handlePageChange = (page: number) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const params: Record<string, string> = { page: String(page) };
    if (selectedCategory) params.category = selectedCategory;
    if (searchQuery) params.search = searchQuery;
    setSearchParams(params);
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    const pages: (number | string)[] = [];

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }

    return (
      <div className="pagination">
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ← {t.home.pagination.prev}
        </button>
        {pages.map((p, idx) =>
          p === '...' ? (
            <span key={`ellipsis-${idx}`} className="pagination-ellipsis">...</span>
          ) : (
            <button
              key={p}
              className={`pagination-btn ${p === currentPage ? 'active' : ''}`}
              onClick={() => handlePageChange(p as number)}
            >
              {p}
            </button>
          )
        )}
        <button
          className="pagination-btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          {t.home.pagination.next} →
        </button>
      </div>
    );
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🇺🇦</span>
              <span>{t.home.hero.community}</span>
            </div>
            <h1 className="hero-title">
              {t.home.hero.title.replace(t.home.hero.titleHighlight, '')}
              <span className="hero-title-highlight">{t.home.hero.titleHighlight}</span>
            </h1>
            <p className="hero-subtitle">
              {t.home.hero.subtitle}
            </p>
            <div className="hero-actions">
              {isAuthenticated ? (
                <Link to="/create-post" className="btn btn-secondary btn-lg">
                  ✏️ {t.nav.createPost}
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-secondary btn-lg">
                    {t.home.joinBanner.register}
                  </Link>
                  <Link to="/login" className="btn btn-outline btn-lg hero-login-btn">
                    {t.nav.login}
                  </Link>
                </>
              )}
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">{totalPosts}+</span>
                <span className="hero-stat-label">{t.home.hero.statPosts}</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <span className="hero-stat-value">8</span>
                <span className="hero-stat-label">{t.home.hero.statCategories}</span>
              </div>
              <div className="hero-stat-divider"></div>
              <div className="hero-stat">
                <span className="hero-stat-value">24/7</span>
                <span className="hero-stat-label">{t.home.hero.statSupport}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section page-section-sm">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.home.categories.title}</h2>
            {selectedCategory && (
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => handleCategoryClick('')}
              >
                {t.home.categories.resetFilter}
              </button>
            )}
          </div>

          {categoriesLoading ? (
            <div className="categories-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton category-card-skeleton"></div>
              ))}
            </div>
          ) : (
            <div className="categories-grid">
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  className={`category-card ${selectedCategory === cat.slug ? 'active' : ''}`}
                  onClick={() => handleCategoryClick(cat.slug)}
                >
                  <span className="category-card-icon">{cat.icon}</span>
                  <span className="category-card-name">{cat.name}</span>
                  <span className="category-card-desc">{cat.description}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Posts Section */}
      <section className="posts-section page-section">
        <div className="container">
          {/* Search + Header */}
          <div className="posts-header">
            <div className="section-header">
              <h2 className="section-title">
                {selectedCategory
                  ? categories.find((c) => c.slug === selectedCategory)?.name || t.home.posts.postsLabel
                  : searchQuery
                  ? `${t.home.posts.searchResultsLabel}: "${searchQuery}"`
                  : t.home.posts.title}
                {!loading && (
                  <span className="posts-count"> ({totalPosts})</span>
                )}
              </h2>
              {isAuthenticated && (
                <Link to="/create-post" className="btn btn-primary btn-sm">
                  + {t.home.posts.createFirst}
                </Link>
              )}
            </div>

            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder={t.home.posts.searchPlaceholder}
                  className="search-input"
                />
                {searchInput && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => {
                      setSearchInput('');
                      if (searchQuery) {
                        const params: Record<string, string> = { page: '1' };
                        if (selectedCategory) params.category = selectedCategory;
                        setSearchParams(params);
                      }
                    }}
                  >
                    ✕
                  </button>
                )}
              </div>
              <button type="submit" className="btn btn-primary">
                {t.home.posts.find}
              </button>
            </form>
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="posts-grid">
              {[...Array(POSTS_PER_PAGE)].map((_, i) => (
                <div key={i} className="post-card-skeleton">
                  <div className="skeleton" style={{ height: '16px', width: '120px' }}></div>
                  <div className="skeleton" style={{ height: '24px', marginTop: '12px' }}></div>
                  <div className="skeleton" style={{ height: '16px', marginTop: '8px', width: '80%' }}></div>
                  <div className="skeleton" style={{ height: '60px', marginTop: '12px' }}></div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="alert alert-error">{error}</div>
          ) : posts.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state-icon">📭</span>
              <h3>{t.home.posts.noResults}</h3>
              <p>
                {searchQuery
                  ? t.home.posts.nothingFound
                  : selectedCategory
                  ? t.home.posts.emptyCategoryText
                  : t.home.posts.noResultsSub}
              </p>
              {isAuthenticated && (
                <Link to="/create-post" className="btn btn-primary">
                  {t.home.posts.createFirst}
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="posts-grid">
                {posts.map((post) => (
                  <PostCard key={post._id} post={post} />
                ))}
              </div>
              {renderPagination()}
            </>
          )}
        </div>
      </section>

      {/* Info Banner */}
      {!isAuthenticated && (
        <section className="join-section">
          <div className="container">
            <div className="join-banner">
              <div className="join-banner-content">
                <h3>{t.home.joinBanner.title}</h3>
                <p>{t.home.joinBanner.subtitle}</p>
              </div>
              <div className="join-banner-actions">
                <Link to="/register" className="btn btn-secondary btn-lg">
                  {t.home.joinBanner.register}
                </Link>
                <Link to="/login" className="btn btn-outline btn-lg">
                  {t.nav.login}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
