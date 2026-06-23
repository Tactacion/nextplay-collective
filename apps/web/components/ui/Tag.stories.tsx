import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Tag } from './Tag';

/**
 * Tag/Chip — Label and filter component
 *
 * Variants:
 *   - default: Static, non-interactive tag
 *   - selectable: Toggle-able tag with selected state
 *   - removable: Dismissible tag with × button
 *
 * Accents: blaze, volt, azure, gold
 *
 * Use for: Sport badges, value filters, skill labels, match criteria, interest areas
 */

const meta = {
  title: 'UI/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Tag (Static)
 * Non-interactive, for display only
 */
export const Default: Story = {
  args: {
    label: 'Basketball',
    variant: 'default',
  },
};

/**
 * Default with Blaze Accent
 */
export const DefaultBlaze: Story = {
  args: {
    label: 'Sustainability',
    variant: 'default',
    accent: 'blaze',
  },
};

/**
 * Default with Volt Accent
 */
export const DefaultVolt: Story = {
  args: {
    label: 'Community',
    variant: 'default',
    accent: 'volt',
  },
};

/**
 * Default with Azure Accent
 */
export const DefaultAzure: Story = {
  args: {
    label: 'Diversity',
    variant: 'default',
    accent: 'azure',
  },
};

/**
 * Default with Gold Accent
 */
export const DefaultGold: Story = {
  args: {
    label: 'Top Match',
    variant: 'default',
    accent: 'gold',
  },
};

/**
 * Selectable Tag (Checkbox-style)
 * Toggles selected state, typically used in form filters
 */
export const Selectable: Story = {
  args: {
    label: 'Basketball',
    variant: 'selectable',
    isSelected: false,
  },
};

/**
 * Selectable Tag (Selected)
 */
export const SelectableSelected: Story = {
  args: {
    label: 'Basketball',
    variant: 'selectable',
    isSelected: true,
    accent: 'blaze',
  },
};

/**
 * Removable Tag (with × button)
 * Used in multi-select chips, tags, breadcrumbs
 */
export const Removable: Story = {
  args: {
    label: 'Values: Sustainability',
    variant: 'removable',
    accent: 'blaze',
  },
};

/**
 * Removable with Volt Accent
 */
export const RemovableVolt: Story = {
  args: {
    label: 'Midwest',
    variant: 'removable',
    accent: 'volt',
  },
};

/**
 * Interactive Selectable (with state)
 * Demonstrates toggle behavior
 */
export const InteractiveSelectable: Story = {
  render: function SelectableDemo() {
    const [isSelected, setIsSelected] = useState(false);

    return (
      <div className="flex flex-col gap-4">
        <p className="text-sm text-chalk-dim">
          {isSelected ? 'Selected ✓' : 'Not selected'}
        </p>
        <Tag
          label="Click me to toggle"
          variant="selectable"
          isSelected={isSelected}
          onSelect={() => setIsSelected(!isSelected)}
          accent="blaze"
        />
      </div>
    );
  },
};

/**
 * Interactive Removable (with state)
 * Demonstrates removal behavior
 */
export const InteractiveRemovable: Story = {
  render: function RemovableDemo() {
    const [tags, setTags] = useState(['Basketball', 'Midwest', 'Sustainability']);

    return (
      <div className="flex flex-col gap-4">
        <p className="text-sm text-chalk-dim">Tags: {tags.length}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Tag
              key={index}
              label={tag}
              variant="removable"
              accent="blaze"
              onRemove={() => setTags(tags.filter((_, i) => i !== index))}
            />
          ))}
        </div>
      </div>
    );
  },
};

/**
 * All Accents (Default Variant)
 * Color comparison for design consistency
 */
export const AllAccentsDefault: Story = {
  render: () => (
    <div className="flex gap-2 flex-wrap">
      <Tag label="Blaze" variant="default" accent="blaze" />
      <Tag label="Volt" variant="default" accent="volt" />
      <Tag label="Azure" variant="default" accent="azure" />
      <Tag label="Gold" variant="default" accent="gold" />
    </div>
  ),
};

/**
 * All Accents (Selectable)
 */
export const AllAccentsSelectable: Story = {
  render: () => (
    <div className="flex gap-2 flex-wrap">
      <Tag
        label="Blaze"
        variant="selectable"
        accent="blaze"
        isSelected={true}
      />
      <Tag
        label="Volt"
        variant="selectable"
        accent="volt"
        isSelected={true}
      />
      <Tag
        label="Azure"
        variant="selectable"
        accent="azure"
        isSelected={true}
      />
      <Tag
        label="Gold"
        variant="selectable"
        accent="gold"
        isSelected={true}
      />
    </div>
  ),
};

/**
 * All Variants Side-by-Side
 */
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div>
        <p className="text-xs text-chalk-dim mb-2">Default</p>
        <Tag label="Basketball" variant="default" />
      </div>
      <div>
        <p className="text-xs text-chalk-dim mb-2">Selectable (unselected)</p>
        <Tag label="Basketball" variant="selectable" isSelected={false} />
      </div>
      <div>
        <p className="text-xs text-chalk-dim mb-2">Selectable (selected)</p>
        <Tag
          label="Basketball"
          variant="selectable"
          isSelected={true}
          accent="blaze"
        />
      </div>
      <div>
        <p className="text-xs text-chalk-dim mb-2">Removable</p>
        <Tag label="Basketball" variant="removable" accent="blaze" />
      </div>
    </div>
  ),
};

/**
 * Sport Badge Grid
 * Realistic usage in athlete profile
 */
export const SportBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {['Basketball', 'Track & Field', 'Volleyball'].map((sport) => (
        <Tag key={sport} label={sport} variant="default" accent="blaze" />
      ))}
    </div>
  ),
};

/**
 * Filter Pills (Multi-Select UI)
 * Realistic usage in search page
 */
export const FilterPills: Story = {
  render: function FilterDemo() {
    const [selected, setSelected] = useState<Record<string, boolean>>({
      Basketball: true,
      Soccer: false,
      Tennis: false,
      Gymnastics: false,
    });

    const toggleFilter = (sport: string) => {
      setSelected({ ...selected, [sport]: !selected[sport] });
    };

    return (
      <div className="flex flex-wrap gap-2">
        {Object.entries(selected).map(([sport, isSelected]) => (
          <Tag
            key={sport}
            label={sport}
            variant="selectable"
            isSelected={isSelected}
            onSelect={() => toggleFilter(sport)}
            accent="blaze"
          />
        ))}
      </div>
    );
  },
};
