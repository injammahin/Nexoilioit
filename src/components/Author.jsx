import { Link } from 'react-router-dom';
import Icon from '@/components/Icon';
import { AUTHOR } from '@/data/growth';

export function AuthorAvatar({ size = 'size-12' }) {
  return AUTHOR.photo
    ? <img src={/size-(8|10|12|14|16)\b/.test(size) ? AUTHOR.photo.replace('.webp', '-sm.webp') : AUTHOR.photo} alt={`${AUTHOR.name}, ${AUTHOR.role}`} className={`${size} rounded-full border object-cover`} width="96" height="96" decoding="async" />
    : <span className={`${size} author-avatar`} aria-hidden="true">MN</span>;
}

/** Author box under every article: name, role, experience and LinkedIn. */
export function AuthorBox() {
  return (
    <div className="mt-8 flex items-start gap-4 rounded-[5px] border bg-mist p-6">
      <AuthorAvatar size="size-14" />
      <div className="min-w-0">
        <p className="text-ink"><Link to={`/authors/${AUTHOR.slug}`} className="hover:text-brand-600">{AUTHOR.name}</Link></p>
        <p className="text-sm text-slate">{AUTHOR.role}</p>
        <p className="mt-2 text-sm leading-6 text-slate">{AUTHOR.bio}</p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
          <a href={AUTHOR.linkedin} target="_blank" rel="noopener" className="link-x"><Icon className="fa-brands fa-linkedin" /> LinkedIn</a>
          <Link to={`/authors/${AUTHOR.slug}`} className="link-x">All articles <Icon className="fa-solid fa-arrow-right arrow" /></Link>
        </p>
      </div>
    </div>
  );
}
