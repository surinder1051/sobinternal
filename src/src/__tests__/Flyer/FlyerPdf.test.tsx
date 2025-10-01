import React from 'react';
import { render, screen } from '@testing-library/react';
import DisplayFlyer from '@/templates/flyer/_components/FlyerPdf';
import { useAppSelector } from '@/utils/hooks/reactUseCustomHooks';

// --- Mock adsScript at module load ---
jest.mock('@/utils/adsTempConstant', () => ({
  adsScript: {
    testPage: {
      leaderboardTop_A: { id: 'top123' },
      leaderboardBottom_A: { id: 'bottom456' },
    },
  },
}));

// Mock PrintFlyer (dynamic import)
jest.mock('@/components/FlyerIframe', () => {
  return ({ storeId }: { storeId: string }) => (
    <div data-testid="print-flyer">PrintFlyer: {storeId}</div>
  );
});

// Mock AdSlot
jest.mock('@/helpers/gpt', () => {
  return ({ id, className }: { id: string; className?: string }) => (
    <div data-testid={`adslot-${id}`} className={className}>
      AdSlot: {id}
    </div>
  );
});

// Mock Redux hook
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
}));

describe('DisplayFlyer Component', () => {
  const mockUseAppSelector = useAppSelector as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders PrintFlyer with the given storeCode', () => {
    mockUseAppSelector.mockReturnValue('testPage');
    render(<DisplayFlyer storeCode="testStore" />);
    expect(screen.getByTestId('print-flyer')).toHaveTextContent('PrintFlyer: testStore');
  });

  it('passes the correct storeCode to PrintFlyer', () => {
    mockUseAppSelector.mockReturnValue('offersPage');
    render(<DisplayFlyer storeCode="specialStore123" />);
    expect(screen.getByText('PrintFlyer: specialStore123')).toBeInTheDocument();
  });

  it('handles undefined page path gracefully', () => {
    mockUseAppSelector.mockReturnValue(undefined);
    render(<DisplayFlyer storeCode="testStore" />);
    expect(screen.getByText('PrintFlyer: testStore')).toBeInTheDocument();
  });

  it('renders top and bottom AdSlots with correct IDs when page path exists', () => {
    mockUseAppSelector.mockReturnValue('testPage');
    render(<DisplayFlyer storeCode="dummy" />);
    expect(screen.getByTestId('adslot-top123')).toHaveTextContent('AdSlot: top123');
    expect(screen.getByTestId('adslot-bottom456')).toHaveTextContent('AdSlot: bottom456');
  });
});
