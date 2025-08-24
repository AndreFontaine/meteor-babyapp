import React from 'react';

export const Preview = ({ preview }: { preview: PreviewProps }) => {
  return <div id="foodPreview">
    <div className="container">
      <div className="header">
        <span>{preview.title}</span>
        <div className="action">
          <i className="fas fa-circle-plus">
          </i>
        </div>
      </div>
      <div>
        <div className="preview">
          <div>{preview.emoji}</div>
          <div className="preview-text">{preview.text}</div>
          <div className="preview-duration">{preview.duration}</div>
        </div>
      </div>
      <div className="footer">
        <div className="preview-text">{preview.indicator}</div>
        <div className="quantities">
          <span>🍼</span>
          <span>0</span>
          <span>🫙</span>
          <span>0 mL</span>
        </div>
        <div className="quantities">
          <span>🤱</span>
          <span>0</span>
          <span>⏰</span>
          <span>| D 0 min. </span>
          <span>| G 0 min. </span>
        </div>
      </div>
    </div>
  </div>
};
export interface PreviewProps {
    _id?: number;
    title: string;
    emoji: string;
    text: string;
    duration: string;
    indicator: string;
}
