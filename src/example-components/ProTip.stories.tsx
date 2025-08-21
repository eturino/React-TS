
import type { Meta, StoryObj } from '@storybook/react';
import ProTip from './ProTip';

const meta = {
  title: 'Example Components/ProTip',
  component: ProTip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ProTip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
