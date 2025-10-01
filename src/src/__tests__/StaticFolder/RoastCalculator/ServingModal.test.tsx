import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import ServingModal from '@/templates/roastCalculator/_components/ServingModal';

// Mock the UI components
jest.mock('@dxp-feed/ui/Box', () => ({
  Box: jest.fn(({ as: Component = 'div', children, ...props }) => (
    <Component {...props}>{children}</Component>
  )),
}));

jest.mock('@dxp-feed/ui/Button', () => ({
  Button: jest.fn(({ children, onClick, ...props }) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  )),
}));

jest.mock('@dxp-feed/ui/Dialog', () => ({
  Dialog: jest.fn(({ isOpen, onClose, children, ...props }) => (
    isOpen ? (
      <div data-testid="dialog" {...props}>
        <div onClick={onClose}>Mock Close Overlay</div>
        {children}
      </div>
    ) : null
  )),
  DialogHeader: jest.fn(({ children, ...props }) => (
    <div data-testid="dialog-header" {...props}>{children}</div>
  )),
  DialogBody: jest.fn(({ children, ...props }) => (
    <div data-testid="dialog-body" {...props}>{children}</div>
  )),
  DialogFooter: jest.fn(({ children, ...props }) => (
    <div data-testid="dialog-footer" {...props}>{children}</div>
  )),
}));

jest.mock('@dxp-feed/ui/Text', () => ({
  Text: jest.fn(({ as: Component = 'p', children, ...props }) => (
    <Component {...props}>{children}</Component>
  )),
}));

describe('ServingModal', () => {
  const mockCloseModal = jest.fn();
  const testLabel = "Test modal message";

  const defaultProps = {
    isModalOpen: true,
    closeModal: mockCloseModal,
    label: testLabel,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly when isModalOpen is true', () => {
    render(<ServingModal {...defaultProps} />);
    
    expect(screen.getByTestId('dialog')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-header')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-body')).toBeInTheDocument();
    expect(screen.getByTestId('dialog-footer')).toBeInTheDocument();
    
    expect(screen.getByText(testLabel)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /close modal/i })).toBeInTheDocument();
  });

  it('does not render when isModalOpen is false', () => {
    render(<ServingModal {...defaultProps} isModalOpen={false} />);
    expect(screen.queryByTestId('dialog')).not.toBeInTheDocument();
  });

  it('calls closeModal when close button is clicked', async () => {
    render(<ServingModal {...defaultProps} />);
    const closeButton = screen.getByRole('button', { name: /close modal/i });
    
    await userEvent.click(closeButton);
    expect(mockCloseModal).toHaveBeenCalledTimes(1);
  });

  it('applies correct className to Dialog component', () => {
    render(<ServingModal {...defaultProps} />);
    const dialog = screen.getByTestId('dialog');
    
    expect(dialog).toHaveClass('max-w-[90%]');
    expect(dialog).toHaveClass('md:max-w-[464px]');
    expect(dialog).toHaveClass('py-4');
    expect(dialog).toHaveClass('px-6');
    expect(dialog).toHaveClass('outline-none');
  });

  it('renders the error icon in DialogBody', () => {
    render(<ServingModal {...defaultProps} />);
    const dialogBody = screen.getByTestId('dialog-body');
    
    expect(dialogBody.querySelector('.icon-error')).toBeInTheDocument();
    expect(dialogBody.querySelector('.icon-error')).toHaveClass('text-[26.67px]');
    expect(dialogBody.querySelector('.icon-error')).toHaveClass('leading-none');
  });

  it('renders the label text with correct styling', () => {
    render(<ServingModal {...defaultProps} />);
    const labelElement = screen.getByText(testLabel);
    
    expect(labelElement).toBeInTheDocument();
    expect(labelElement).toHaveClass('text-brandBlack');
    expect(labelElement).toHaveClass('font-bold');
    expect(labelElement).toHaveClass('max-w-[300px]');
    expect(labelElement).toHaveClass('m-auto');
  });

  it('renders the close button with correct attributes', () => {
    render(<ServingModal {...defaultProps} />);
    const closeButton = screen.getByRole('button', { name: /close modal/i });
    
    expect(closeButton).toHaveClass('text-gray-500');
    expect(closeButton).toHaveClass('font-bold');
    expect(closeButton).toHaveClass('text-lg');
    expect(closeButton).toHaveAttribute('aria-label', 'Close modal');
  });

  it('renders the close icon inside the button', () => {
    render(<ServingModal {...defaultProps} />);
    const closeButton = screen.getByRole('button', { name: /close modal/i });
    
    expect(closeButton.querySelector('.demo-icon')).toBeInTheDocument();
    expect(closeButton.querySelector('.demo-icon')).toHaveClass('icon-close');
    expect(closeButton.querySelector('.demo-icon')).toHaveClass('text-brandBlack');
    expect(closeButton.querySelector('.demo-icon')).toHaveClass('text-[14px]');
  });
});