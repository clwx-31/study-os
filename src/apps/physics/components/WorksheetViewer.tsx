import React, { useState } from 'react';
import { Image as ImageIcon, ZoomIn, ZoomOut, Maximize2, X, Eye, EyeOff } from 'lucide-react';

interface Props {
  imagePath: string;
  title: string;
}

export const WorksheetViewer: React.FC<Props> = ({ imagePath, title }) => {
  const [visible, setVisible] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <ImageIcon className="h-4 w-4 text-indigo-500" />
            <span>Original Worksheet Photo</span>
          </div>
          <div className="flex items-center gap-1.5">
            {visible && (
              <>
                <button
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
                  disabled={zoom <= 1}
                  title="Zoom out"
                  className="rounded-md border border-slate-300 dark:border-slate-700 p-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="px-1.5 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                  disabled={zoom >= 2.5}
                  title="Zoom in"
                  className="rounded-md border border-slate-300 dark:border-slate-700 p-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setLightbox(true)}
                  title="Full-screen view"
                  className="rounded-md border border-slate-300 dark:border-slate-700 p-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </>
            )}
            <button
              onClick={() => setVisible((v) => !v)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
            >
              {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {visible ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {visible && (
          <div className="max-h-[420px] overflow-auto bg-slate-100 dark:bg-slate-950 p-3">
            <img
              src={imagePath}
              alt={`Original worksheet: ${title}`}
              style={{
                width: `${zoom * 100}%`,
                maxWidth: 'none',
              }}
              className="mx-auto rounded-lg shadow-sm transition-all duration-150 cursor-zoom-in"
              onClick={() => setLightbox(true)}
            />
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-xs"
          onClick={() => setLightbox(false)}
        >
          <button
            onClick={() => setLightbox(false)}
            aria-label="Close full-screen image"
            className="fixed right-5 top-5 rounded-full bg-slate-800/90 p-2.5 text-white hover:bg-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={imagePath}
            alt={`Full-screen worksheet: ${title}`}
            className="max-h-[92vh] max-w-[94vw] rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
