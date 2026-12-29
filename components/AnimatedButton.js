"use client";

/**
 * AnimatedButton Component
 *
 * Shared link button. Motion lives in app/globals.css (.btn-primary, .btn-secondary).
 *
 * @param {Object} props - Component props
 * @param {string} props.href - Link URL
 * @param {string} props.children - Button text
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.external] - Whether link opens in new tab
 * @param {string} [props.rel] - Link rel attribute
 * @param {string} [props.variant] - Button variant: 'filled' (default) or 'outlined'
 * @param {Function} [props.onClick] - Optional click handler
 */
export default function AnimatedButton({
  href,
  children,
  className = '',
  external = false,
  rel = '',
  variant = 'filled',
  onClick
}) {
  const variantClass = variant === 'outlined' ? "btn-secondary" : "btn-primary";

  const linkProps = external
    ? { target: "_blank", rel: rel || "nofollow noopener" }
    : {};

  return (
    <a
      href={href}
      onClick={onClick}
      className={`${variantClass} btn-base inline-flex items-center justify-center ${className}`}
      {...linkProps}
    >
      <span className="flex items-center gap-2">
        {children}
      </span>
    </a>
  );
}
