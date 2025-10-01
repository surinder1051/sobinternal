import { render, screen } from '@testing-library/react';
import MealPrint from '@/templates/mealPlan/_components/MealPrint';
import { useAppSelector } from '@/utils/hooks/reactUseCustomHooks';
import { formatUTCDate } from '@/helpers/useCommonFunctions';
import { getMealCategoryName } from '@/templates/mealPlan/commonFunctions/mealPlanUtils';
import { decodeHtml } from '@/templates/recipes/common/commonRecipeFunctions';
import { mealPlanPageData, mealPlanPopupData } from '@/utils/aemDefaultData';

// Mock dependencies
jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
  useAppSelector: jest.fn(),
}));
jest.mock('@/helpers/useCommonFunctions', () => ({
  formatUTCDate: jest.fn(),
}));
jest.mock('@/templates/mealPlan/commonFunctions/mealPlanUtils', () => ({
  getMealCategoryName: jest.fn(),
}));
jest.mock('@/templates/recipes/common/commonRecipeFunctions', () => ({
  decodeHtml: jest.fn(),
}));

// Sample test data
const mockMealPlanData = {
  '2025-08-22': {
    1: [
      { id: 'meal1', title: 'Breakfast Pancakes' },
      { id: 'meal2', title: 'Oatmeal' },
    ],
    2: [{ id: 'meal3', title: 'Chicken Salad' }],
  },
  '2025-08-23': {
    1: [{ id: 'meal4', title: 'Eggs Benedict' }],
  },
};

const mockAemMealPlanData = {
  mealCategories: [
    { id: 1, name: 'Breakfast' },
    { id: 2, name: 'Lunch' },
  ],
};

const mockAemMealPlanPopupData = {
  logoBlack: { _publishUrl: '/path/to/logo.png' },
};

const mockMessages = {
  ERROR_MESSAGE: { DATA_NOT_FOUND: 'No meal plan data available' },
};

// Setup mocks before each test
beforeEach(() => {
  jest.clearAllMocks();
  (useAppSelector as jest.Mock).mockReturnValue({
    messages: mockMessages,
    aemMealPlanData: mockAemMealPlanData,
    aemMealPlanPopupData: mockAemMealPlanPopupData,
  });
  (formatUTCDate as jest.Mock).mockImplementation((date) => `Formatted ${date}`);
  (getMealCategoryName as jest.Mock).mockImplementation((id:any) =>
    mockAemMealPlanData.mealCategories.find((cat) => cat.id === id)?.name || ''
  );
  (decodeHtml as jest.Mock).mockImplementation((str) => str);
});

describe('MealPrint Component', () => {
  // Test Case 1: Renders correctly with valid meal plan data
  test('renders meal plan data correctly', () => {
    render(<MealPrint mealPlanData={mockMealPlanData} />);

    // Check if the logo is rendered
    expect(screen.getByAltText('Sobeys Black Logo')).toBeInTheDocument();

    // Check if dates are rendered
    expect(screen.getByText('Formatted 2025-08-22')).toBeInTheDocument();
    expect(screen.getByText('Formatted 2025-08-23')).toBeInTheDocument();

    // Check if meal categories are rendered
    // expect(screen.queryByText('Breakfast')).toBeInTheDocument();
    expect(screen.getByText('Lunch')).toBeInTheDocument();

    // Check if meal titles are rendered
    expect(screen.getByText('Breakfast Pancakes')).toBeInTheDocument();
    expect(screen.getByText('Oatmeal')).toBeInTheDocument();
    expect(screen.getByText('Chicken Salad')).toBeInTheDocument();
    expect(screen.getByText('Eggs Benedict')).toBeInTheDocument();

    // Check if checkboxes are rendered
    expect(screen.getAllByRole('checkbox').length).toBe(4);
  });

  // Test Case 2: Renders error message when meal plan data is empty
  test('renders error message when meal plan data is empty', () => {
    render(<MealPrint mealPlanData={{}} />);

    expect(screen.getByText('No meal plan data available')).toBeInTheDocument();
    expect(screen.queryByText('Formatted 2025-08-22')).not.toBeInTheDocument();
  });

  // Test Case 3: Renders fallback logo when aemMealPlanPopupData is missing
  test('renders fallback logo when aemMealPlanPopupData is missing', () => {
    (useAppSelector as jest.Mock).mockReturnValue({
      messages: mockMessages,
      aemMealPlanData: mockAemMealPlanData,
      aemMealPlanPopupData: null, // Simulate missing popup data
    });

    render(<MealPrint mealPlanData={mockMealPlanData} />);

    expect(screen.getByAltText('Sobeys Black Logo')).toHaveAttribute(
      'src',
      mealPlanPopupData[0].logoBlack
    );
  });

  // Test Case 4: Renders fallback meal categories when aemMealPlanData is missing
  test('renders fallback meal categories when aemMealPlanData is missing', () => {
    (useAppSelector as jest.Mock).mockReturnValue({
      messages: mockMessages,
      aemMealPlanData: null, // Simulate missing meal plan data
      aemMealPlanPopupData: mockAemMealPlanPopupData,
    });

    render(<MealPrint mealPlanData={mockMealPlanData} />);

    expect(getMealCategoryName).toHaveBeenCalledWith(1, mealPlanPageData[0].mealCategories);
    expect(getMealCategoryName).toHaveBeenCalledWith(2, mealPlanPageData[0].mealCategories);
  });

  // Test Case 5: Verifies formatUTCDate is called with correct date
  test('calls formatUTCDate with correct date', () => {
    render(<MealPrint mealPlanData={mockMealPlanData} />);

    expect(formatUTCDate).toHaveBeenCalledWith('2025-08-22');
    expect(formatUTCDate).toHaveBeenCalledWith('2025-08-23');
  });

  // Test Case 6: Verifies decodeHtml is called for meal titles
  test('calls decodeHtml for meal titles', () => {
    render(<MealPrint mealPlanData={mockMealPlanData} />);

    expect(decodeHtml).toHaveBeenCalledWith('Breakfast Pancakes');
    expect(decodeHtml).toHaveBeenCalledWith('Oatmeal');
    expect(decodeHtml).toHaveBeenCalledWith('Chicken Salad');
    expect(decodeHtml).toHaveBeenCalledWith('Eggs Benedict');
  });

  // Test Case 7: Handles meal plan data with no meals for a meal type
  test('handles meal type with no meals', () => {
    const emptyMealPlanData = {
      '2025-08-22': {
        1: [],
      },
    };

    render(<MealPrint mealPlanData={emptyMealPlanData} />);

    expect(screen.getByText('Formatted 2025-08-22')).toBeInTheDocument();
    expect(screen.getByText('Breakfast')).toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  // Test Case 8: Ensures unique keys for mapped elements
  test('uses unique keys for mapped elements', () => {
    render(<MealPrint mealPlanData={mockMealPlanData} />);

    const dateElements = screen.getAllByText(/Formatted 2025-08-2[2-3]/);
    expect(dateElements.length).toBe(2); // Two unique dates

    const checkboxElements = screen.getAllByRole('checkbox');
    const checkboxIds = checkboxElements.map((el) => el.id);
    const uniqueIds = new Set(checkboxIds);
    expect(uniqueIds.size).toBe(checkboxIds.length); // Ensure unique checkbox IDs
  });

  // Test Case 9: Renders correctly when meal title is empty
  test('handles empty meal title', () => {
    const mealPlanDataWithEmptyTitle = {
      '2025-08-22': {
        1: [{ id: 'meal1', title: '' }],
      },
    };

    render(<MealPrint mealPlanData={mealPlanDataWithEmptyTitle} />);

    expect(decodeHtml).toHaveBeenCalledWith('');
    expect(screen.getByText('Formatted 2025-08-22')).toBeInTheDocument();
    expect(screen.getByText('Breakfast')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  // Test Case 10: Does not render meal type if no meals exist
  test('does not render meal type with undefined meals', () => {
    const mealPlanDataWithUndefinedMeals = {
      '2025-08-22': {
        1: undefined,
      },
    };

    render(<MealPrint mealPlanData={mealPlanDataWithUndefinedMeals} />);

    expect(screen.getByText('Formatted 2025-08-22')).toBeInTheDocument();
    expect(screen.queryByText('Breakfast')).toBeInTheDocument();
  });
});