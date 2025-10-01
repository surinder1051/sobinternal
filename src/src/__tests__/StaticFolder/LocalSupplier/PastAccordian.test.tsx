import React from 'react';
import { render, screen } from '@testing-library/react';
import PastWinnersAccordion from '@/templates/localSupplier/_components/PastWinnersAccordion';


const mockProps = {
  faqlist: [
    {
      label: '2021 Past Winners',
      cardlist: [
        { title: 'British Columbia', carddescription: '<ul><li><b>Best New Local Supply Partner </b>- Holy Napoli Pizza Inc.</li></ul>' },
        { title: 'Alberta', carddescription: '<ul><li><b>Best New Local Supply Partner </b>- The Cheese Factory</li></ul>' },
      ]
    },
    {
      label: '2020 Past Winners',
      cardlist: [
        { title: 'Saskatchewan', carddescription: '<ul><li><b>Best New Local Supply Partner</b> - Hanes Hummus</li></ul>' }
      ]
    }
  ]
};

describe('PastWinnersAccordion Component', () => {
  it('renders all accordion headers correctly', () => {
    render(<PastWinnersAccordion props={mockProps} />);

    expect(screen.getByText('2021 Past Winners')).toBeInTheDocument();
    expect(screen.getByText('2020 Past Winners')).toBeInTheDocument();
  });

  it('renders all card titles correctly', () => {
    render(<PastWinnersAccordion props={mockProps} />);

    expect(screen.getByText('British Columbia')).toBeInTheDocument();
    expect(screen.getByText('Alberta')).toBeInTheDocument();
    expect(screen.getByText('Saskatchewan')).toBeInTheDocument();
  });

  it('renders card description HTML correctly', () => {
    render(<PastWinnersAccordion props={mockProps} />);
  
    const boldTexts = screen.getAllByText('Best New Local Supply Partner', { exact: false });
    expect(boldTexts.length).toBeGreaterThan(0);
  
    expect(screen.getByText(/Holy Napoli Pizza Inc./)).toBeInTheDocument();
    expect(screen.getByText(/The Cheese Factory/)).toBeInTheDocument();
    expect(screen.getByText(/Hanes Hummus/)).toBeInTheDocument();
  });
  

  it('renders correct number of accordion items', () => {
    render(<PastWinnersAccordion props={mockProps} />);

    const accordionHeaders = screen.getAllByRole('button');
    expect(accordionHeaders.length).toBe(2);
  });
});
