import './index';
import type { Meta, StoryObj } from '@storybook/web-components-vite';

const render = () => {
  const element = document.createElement('page-options');
  return element;
};

const meta = {
  title: 'Pages/page-options',
  tags: ['autodocs'],
  render,
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const pageOptions: Story = {
  render,
};
