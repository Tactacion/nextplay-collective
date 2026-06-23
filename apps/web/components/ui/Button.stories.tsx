import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

/**
 * Button — Primary CTA and interactive element
 *
 * Variants: primary (blaze), volt, outline, ghost
 * Sizes: sm, md, lg
 * States: default, hover, active, disabled
 *
 * Use for: Form submit, navigation, modal actions, "Find Your Match", "Start Scouting"
 */

const meta = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Primary Button (blaze orange-red background)
 * Default CTA for high-emphasis actions
 */
export const Primary: Story = {
  args: {
    children: 'Find Your Match',
    variant: 'primary',
    size: 'md',
  },
};

/**
 * Volt Button (lime-green background)
 * Secondary CTA for success states or alternate actions
 */
export const Volt: Story = {
  args: {
    children: 'Get Started',
    variant: 'volt',
    size: 'md',
  },
};

/**
 * Outline Button (blaze border, transparent background)
 * Tertiary CTA for less-emphasized actions
 */
export const Outline: Story = {
  args: {
    children: 'Cancel',
    variant: 'outline',
    size: 'md',
  },
};

/**
 * Ghost Button (transparent, chalk text)
 * Low-emphasis actions, secondary navigation
 */
export const Ghost: Story = {
  args: {
    children: 'Skip',
    variant: 'ghost',
    size: 'md',
  },
};

/**
 * Small Size
 * For compact contexts (inputs, filter pills, etc.)
 */
export const Small: Story = {
  args: {
    children: 'Apply',
    variant: 'primary',
    size: 'sm',
  },
};

/**
 * Large Size
 * For prominent CTAs (hero section, form submit)
 */
export const Large: Story = {
  args: {
    children: 'Start Scouting',
    variant: 'primary',
    size: 'lg',
  },
};

/**
 * Disabled State
 * Used for loading or unavailable actions
 */
export const Disabled: Story = {
  args: {
    children: 'Find Your Match',
    variant: 'primary',
    size: 'md',
    disabled: true,
  },
};

/**
 * All Variants Together
 * Visual comparison of button styles
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4 flex-wrap">
      <Button variant="primary" size="md">
        Primary
      </Button>
      <Button variant="volt" size="md">
        Volt
      </Button>
      <Button variant="outline" size="md">
        Outline
      </Button>
      <Button variant="ghost" size="md">
        Ghost
      </Button>
    </div>
  ),
};

/**
 * All Sizes Together
 * Visual comparison of button sizes
 */
export const AllSizes: Story = {
  render: () => (
    <div className="flex gap-4 flex-wrap items-center">
      <Button variant="primary" size="sm">
        Small
      </Button>
      <Button variant="primary" size="md">
        Medium
      </Button>
      <Button variant="primary" size="lg">
        Large
      </Button>
    </div>
  ),
};
