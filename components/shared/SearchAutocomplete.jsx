"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import "./SearchAutocomplete.scss";
import { useRouter } from "next/navigation";

const products = [
  {
    _createdAt: '2026-06-13T09:50:45Z',
    _id: '1aaa44fd-25ea-4750-b692-bd62431e285e',
    _rev: 'gtu5GbgWFmPyh6rWLLNh6z',
    _system: { base: [Object] },
    _type: 'allProducts',
    _updatedAt: '2026-07-17T14:54:46Z',
    additionalInformation: [ [Object], [Object], [Object] ],
    bulletDescription: [ 'sadsad', 'asdsadsa' ],
    category: {
      _id: '666b33d6-7d4b-46d7-874e-b9e1150c77b0',
      name: 'Manikins',
      slug: null
    },
    company: 'Perfora',
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).",
    featured: true,
    id: '67',
    images: [ [Object], [Object], [Object], [Object] ],
    imageurl: { _type: 'image', asset: [Object] },
    instock: false,
    item: 'Water Flosser',
    price: 233,
    rating: 3,
    slug: { _type: 'slug', current: 'water-flosser' },
    stock: 4
  },
  {
    _createdAt: '2026-06-13T09:48:49Z',
    _id: '1b223939-eacf-45e9-b1b0-7de4eb75f5d9',
    _rev: 'V4bwA4WXpMSvjp6CQVPDNN',
    _system: { base: [Object] },
    _type: 'allProducts',
    _updatedAt: '2026-07-11T19:46:41Z',
    category: {
      _id: '409a7bda-28fd-465c-818c-5592e6ca3e59',
      name: 'AED',
      slug: null
    },
    company: 'aed',
    description: 'fgdsfgdsfgdffgdfg',
    featured: true,
    id: '43',
    images: [ [Object] ],
    imageurl: { _type: 'image', asset: [Object] },
    instock: true,
    item: 'CPR Manikin',
    price: 23423.24,
    rating: 4,
    slug: { _type: 'slug', current: 'cpr-manikin' },
    stock: 5
  },
  {
    _createdAt: '2026-07-17T19:18:44Z',
    _id: '6810495b-a18d-43cd-84fb-b31553b8ad12',
    _rev: '5vm5rM9WBmPOGGMXKFC7j2',
    _system: { base: [Object] },
    _type: 'allProducts',
    _updatedAt: '2026-07-17T19:21:36Z',
    bulletDescription: [ 'Digital thermometer with battery', 'Smart AI sensers' ],
    category: {
      _id: '666b33d6-7d4b-46d7-874e-b9e1150c77b0',
      name: 'Manikins',
      slug: null
    },
    company: 'Apollo',
    description: 'Lorem Ispum',
    featured: true,
    id: '44',
    images: [ [Object], [Object] ],
    imageurl: { _type: 'image', asset: [Object] },
    instock: true,
    item: 'Digital Thermometer',
    price: 455.25,
    rating: 5,
    slug: { _type: 'slug', current: 'digital-thermometer' },
    stock: 56
  },
  {
    _createdAt: '2026-07-11T07:20:30Z',
    _id: 'e858cbc1-c152-4108-b8a1-8fbc552229be',
    _rev: 'syee4bPabaYBFmMKialdfg',
    _system: { base: [Object] },
    _type: 'allProducts',
    _updatedAt: '2026-07-11T22:47:28Z',
    category: {
      _id: '409a7bda-28fd-465c-818c-5592e6ca3e59',
      name: 'AED',
      slug: null
    },
    company: 'Philips',
    description: 'csdcscsdc',
    featured: true,
    id: '34',
    imageurl: { _type: 'image', asset: [Object] },
    instock: true,
    item: 'Wheelchair',
    price: 4265.23,
    rating: 1,
    slug: { _type: 'slug', current: 'wheel-chair' }
  }
]

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Wrap matched substring(s) in <mark>, case-insensitive
function highlight(text, query) {
  if (!query) return text;
  const re = new RegExp(escapeRegex(query), "gi");
  return text.replace(re, (m) => `<mark>${m}</mark>`);
}


export default function SearchAutocomplete({ medicines = products, onSelect }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchWrapperRef = useRef(null);
  const searchInputRef = useRef(null);
  const activeItemRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return medicines.filter(
      (m) =>
        m.item.toLowerCase().includes(q) ||
        m.category.name.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q)
    );
  }, [query, medicines]);

  // Reset active index whenever the result set changes
  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  // Open or close dropdown based on whether there's a query
  useEffect(() => {
    setIsOpen(query.trim().length > 0);
  }, [query]);

  // Scroll active item into view on keyboard navigation
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  function handleInputChange(e) {
    setQuery(e.target.value);
  }

  function handleClear() {
    setQuery("");
    setIsOpen(false);
    searchInputRef.current?.focus();
  }

  function selectResult(index) {
    const item = results[index];
    if (!item) return;
    setQuery(item.item);
    setIsOpen(false);
    if (onSelect) {
      onSelect(item);
    } else {
      router.push(`/products/${item.slug?.current}`);
    }
  }

  function handleKeyDown(e) {
    if (!isOpen || results.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) selectResult(activeIndex);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (activeIndex >= 0) {
      selectResult(activeIndex);
    }
  }

  return (
    <div className="search-wrapper" ref={searchWrapperRef}>
      <form
        className={`search-bar ${isFocused ? "focused" : ""}`}
        onSubmit={handleSubmit}
      >
        <span className="search-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </span>

        <input
          ref={searchInputRef}
          className="search-input"
          type="text"
          placeholder="Search products..."
          autoComplete="off"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
        />

        <button
          type="button"
          className={`clear-btn ${query.length > 0 ? "visible" : ""}`}
          onClick={handleClear}
        >
          &#10005;
        </button>

        {/* <button type="submit" className="search-submit">
          Search
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button> */}
      </form>

      <div className={`dropdown ${isOpen ? "open" : ""}`}>
        <div className="dropdown-header">
          {results.length} RESULT{results.length !== 1 ? "S" : ""} FOUND
        </div>

        <div className="dropdown-list">
          {results.length === 0 ? (
            <div className="no-results">No products found for &quot;{query}&quot;</div>
          ) : (
            results.map((m, i) => (
              <a
                key={m.item}
                href={`/products/${m.slug?.current || ""}`} // real destination as fallback
                ref={i === activeIndex ? activeItemRef : null}
                className={`result-item ${i === activeIndex ? "active" : ""}`}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={(e) => {
                  e.preventDefault();
                  selectResult(i);
                }}
              >
                <span className="result-body">
                  <span className="result-title-row">
                    <span
                      className="result-title"
                      dangerouslySetInnerHTML={{ __html: highlight(m.item, query) }}
                    />
                  </span>
                  <span
                    className="result-subtitle"
                    dangerouslySetInnerHTML={{
                      __html: `${highlight(m.category.name, query)} &nbsp;&middot;&nbsp; ${m.company}`,
                    }}
                  />
                </span>
                <span className={`result-stock ${m.instock ? "in-stock" : "out-of-stock"}`}>
                  {m.instock ? "In Stock" : "Out of Stock"}
                </span>
              </a>
            ))
          )}
        </div>

        <div className="dropdown-footer">
          <span><kbd>&uarr;&darr;</kbd> to navigate</span>
          <span><kbd>Enter</kbd> to select</span>
          <span><kbd>Esc</kbd> to close</span>
        </div>
      </div>
    </div>
  );
}


