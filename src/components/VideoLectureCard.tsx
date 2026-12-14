import React, { useState } from 'react';
import { ExternalLink, Globe, Play } from 'lucide-react';
import { Lang, VideoLecture } from '../types/course';
import { UI_STRINGS, t } from '../i18n/ui';
import { MathText } from './MathText';

interface VideoLectureCardProps {
  video: VideoLecture;
  lang: Lang;
}

export const VideoLectureCard: React.FC<VideoLectureCardProps> = ({ video, lang }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`;
  const thumbUrl = `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;

  return (
    <article className="video-card">
      <div className="video-stage">
        {isLoaded ? (
          <iframe
            className="video-iframe"
            src={embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="video-poster-btn"
            onClick={() => setIsLoaded(true)}
            aria-label={`${t(UI_STRINGS.loadVideoPlayer, lang)}: ${video.title}`}
          >
            <img src={thumbUrl} alt={video.title} className="video-thumb" loading="lazy" />
            <div className="video-poster-overlay">
              <div className="play-medallion">
                <Play size={22} fill="currentColor" style={{ marginLeft: '2px' }} />
              </div>
              <span className="play-caption">{t(UI_STRINGS.loadVideoPlayer, lang)}</span>
            </div>
            <span className="video-duration-pill">{video.duration}</span>
          </button>
        )}
      </div>

      <div className="video-meta-panel">
        <div>
          <div className="video-badges">
            <span className="video-style-badge">{video.style}</span>
            <span className="video-lang-badge">
              <Globe size={11} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
              {t(UI_STRINGS.englishAudioBadge, lang)}
            </span>
          </div>

          <h3 className="video-title">{video.title}</h3>
          <div className="video-channel">
            {video.channel}
            {video.institution ? ` · ${video.institution}` : ''}
          </div>

          <MathText text={t(video.summary, lang)} as="p" className="video-summary" />

          {video.focusPoints.length > 0 && (
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--text-muted)',
                  marginBottom: '0.35rem',
                }}
              >
                {t(UI_STRINGS.keyTakeaways, lang)}
              </div>
              <ul className="video-focus-list">
                {video.focusPoints.map((pt, idx) => (
                  <li key={idx}>
                    <MathText text={t(pt, lang)} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="video-footer">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            YouTube · {video.duration}
          </span>
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="youtube-ext-link">
            <span>{t(UI_STRINGS.watchOnYoutube, lang)}</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </article>
  );
};
