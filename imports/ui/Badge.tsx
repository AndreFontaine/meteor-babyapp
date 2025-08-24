import React from 'react';

export const Badge = ({ badge }: { badge: BadgeProps }) => {
  return <li>{badge.text}</li>;
};

export interface BadgeProps {
  _id?: number;
  text: string;
}
