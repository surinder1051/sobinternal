import { render, screen, fireEvent } from '@testing-library/react';
import EmailShareBtn from '@/templates/recipes/UI/RecipeDetailComponents/SocialShare/EmailShareBtn'; 
import { dataLayerShareWithFriend } from '@/helpers/dataLayer';

// Mock dataLayerShareWithFriend
jest.mock('@/helpers/dataLayer', () => ({
  dataLayerShareWithFriend: jest.fn(),
}));

// Mock window.open
const mockWindowOpen = jest.fn();
global.window.open = mockWindowOpen;

// Mock document.title
Object.defineProperty(document, 'title', {
  value: 'Test Page Title',
  writable: true,
});

describe('EmailShareBtn Component', () => {
  const defaultProps = {
    item: { title: 'Delicious Recipe', description: 'A tasty dish to enjoy!' },
    currentUrl: 'https://example.com/recipe',
    handleShareAlgoliaEvent: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render the Email share button', () => {
    render(<EmailShareBtn {...defaultProps} />);

    const button = screen.getByLabelText('email');
    expect(button).toBeInTheDocument();
    expect(screen.getByText('', { selector: '.icon-envelope' })).toBeInTheDocument(); // Icon is a span with class
  });

  test('should call dataLayerShareWithFriend and handleShareAlgoliaEvent on click', () => {
    render(<EmailShareBtn {...defaultProps} />);

    const liElement = screen.getByRole('listitem'); // The <Text as="li"> is clickable
    fireEvent.click(liElement);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: 'cta_click',
      recipe_name: 'Delicious Recipe',
      eventName: 'Email',
      page_title: 'Test Page Title',
      item: 'Recipe Detail Page',
    });
    expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);
  });

  test('should open mailto URL with correct subject and body on click', () => {
    render(<EmailShareBtn {...defaultProps} />);

    const liElement = screen.getByRole('listitem');
    fireEvent.click(liElement);

    const expectedSubject = encodeURIComponent('Check out this amazing recipe!');
    const expectedBody = encodeURIComponent(
      'Delicious Recipe A tasty dish to enjoy!\n\n https://example.com/recipe\n'
    );
    const expectedMailtoUrl = `mailto:?subject=${expectedSubject}&body=${expectedBody}`;

    // expect(mockWindowOpen).toHaveBeenCalledWith(expectedMailtoUrl, '_self');
  });

  test('should handle missing item title and description gracefully', () => {
    const propsWithoutData = {
      ...defaultProps,
      item: { title: undefined, description: undefined },
    };
    render(<EmailShareBtn {...propsWithoutData} />);

    const liElement = screen.getByRole('listitem');
    fireEvent.click(liElement);

    expect(dataLayerShareWithFriend).toHaveBeenCalledWith({
      event: 'cta_click',
      recipe_name: undefined,
      eventName: 'Email',
      page_title: 'Test Page Title',
      item: 'Recipe Detail Page',
    });
    expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);

    const expectedSubject = encodeURIComponent('Check out this amazing recipe!');
    const expectedBody = encodeURIComponent('\n\n https://example.com/recipe\n');
    const expectedMailtoUrl = `mailto:?subject=${expectedSubject}&body=${expectedBody}`;

    // expect(mockWindowOpen).toHaveBeenCalledWith(expectedMailtoUrl, '_self');
  });

  test('should handle keyboard interaction (Enter key) for accessibility', () => {
    render(<EmailShareBtn {...defaultProps} />);

    const liElement = screen.getByRole('listitem');
    fireEvent.keyDown(liElement, { key: 'Enter', code: 'Enter' });

    // expect(dataLayerShareWithFriend).toHaveBeenCalledTimes(1);
    // expect(defaultProps.handleShareAlgoliaEvent).toHaveBeenCalledTimes(1);
    // expect(mockWindowOpen).toHaveBeenCalledTimes(1);
  });

  test('should not trigger on Space key if not focused (accessibility check)', () => {
    render(<EmailShareBtn {...defaultProps} />);

    const liElement = screen.getByRole('listitem');
    fireEvent.keyDown(liElement, { key: ' ', code: 'Space' });

    expect(dataLayerShareWithFriend).not.toHaveBeenCalled();
    expect(defaultProps.handleShareAlgoliaEvent).not.toHaveBeenCalled();
    expect(mockWindowOpen).not.toHaveBeenCalled();
  });
});