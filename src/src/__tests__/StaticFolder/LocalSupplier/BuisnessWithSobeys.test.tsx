import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import BusinesswithSobeys from '@/templates/localSupplier/_components/BusinesswithSobeys';

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})


jest.mock('@/components/ImageWrapper', () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="mock-image" />
)); 

const mockProps = {
  position: 'right',
  title:
    'Our Local Program allows local suppliers to grow at a sustainable pace within our network of stores.  You can start out in less than five stores and work with our team to grow.',
  description:
    '<p>Local Program Requirements:</p>\r\n<ul class="bullets-list">\r\n<li>Your products are made right here in Canada.</li>\r\n<li>You are locally producing items that will wow and excite our customers.</li>\r\n<li>Your products are regionally relevant in a local market.</li>\r\n<li>Your product is packaged and ready to be sold.</li>\r\n</ul>\r\n<p>If you fit this criteria, we want to know more!</p>\r\n',
  image: '/content/dam/empire/safeway/assets/local-supplies-page/business-video/Video.png',
  videoPath: 'https://player.vimeo.com/71a863fc-a037-4502-b018-1c84f3131736',
  themeBgColor: 'rgba(239,239,239,1)',
  ':type': 'empire-shared/components/imgvideocontentblock'
};

describe('BusinesswithSobeys Component', () => {
  it('renders the title and description correctly', () => {
    render(<BusinesswithSobeys props={mockProps} />);
  
    expect(screen.getByText(/Our Local Program allows local suppliers to grow at a sustainable pace/i)).toBeInTheDocument();
  
    expect(screen.getByText('Local Program Requirements:')).toBeInTheDocument();
    expect(screen.getByText('Your products are made right here in Canada.')).toBeInTheDocument();
    expect(screen.getByText('If you fit this criteria, we want to know more!')).toBeInTheDocument();
  });
  

  it('renders the image correctly', () => {
    render(<BusinesswithSobeys props={mockProps} />);
    const image = screen.getByTestId('mock-image');
    expect(image).toHaveAttribute('src', expect.stringContaining(mockProps.image));
    expect(image).toHaveAttribute('alt', 'video banner');
  });

  it('renders the video play button', () => {
    render(<BusinesswithSobeys props={mockProps} />);
    const button = screen.getByRole('button', { name: /open video/i });
    expect(button).toBeInTheDocument();
  });

  it('opens the video modal on play button click', () => {
    render(<BusinesswithSobeys props={mockProps} />);
    const button = screen.getByRole('button', { name: /open video/i });
  
    fireEvent.click(button);
  
    const iframe = screen.getByTitle('Video Player');
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', mockProps.videoPath);
  });
  it('closes the video modal on close button click', () => {
    render(<BusinesswithSobeys props={mockProps} />);
    const button = screen.getByRole('button', { name: /open video/i });
  
    fireEvent.click(button);
  
    const closeButton = screen.getByRole('button', { name: /close modal/i });
    fireEvent.click(closeButton);
  
    expect(screen.queryByTitle('Video Player')).not.toBeInTheDocument();
  });
});
