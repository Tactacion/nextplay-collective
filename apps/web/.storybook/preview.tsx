import type { Preview } from '@storybook/react';
import React from 'react';
import '../app/globals.css';

/**
 * NextPlay Collective Storybook Preview
 *
 * Global setup:
 * - Imports Jersey design tokens from app/globals.css
 * - Sets dark theme by default (class-based dark mode)
 * - Adds a theme decorator for consistent story rendering
 */

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        {
          name: 'dark',
          value: '#090C12', // ink dark
        },
        {
          name: 'light',
          value: '#F7F9FC', // ink light
        },
      ],
    },
  },
  decorators: [
    (Story) => (
      <div className="dark">
        <div
          style={{
            backgroundColor: 'rgb(var(--c-ink))',
            color: 'rgb(var(--c-chalk))',
            minHeight: '100vh',
            padding: '2rem',
            transition: 'background-color 0.4s ease, color 0.4s ease',
          }}
        >
          <Story />
        </div>
      </div>
    ),
  ],
};

export default preview;
