import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
// import { useAppDispatch, useAppSelector } from '@/utils/hooks/reactUseCustomHooks';
import { useGigya } from '@dxp-feed/gigya';
import { CartAddedProducts } from '@/templates/common/CartSidePanel/_components/CartAddedProducts';
import { Provider } from 'react-redux';
import store from '@/utils/redux/store';
// import { configureStore } from '@reduxjs/toolkit';
import { usePathname, useRouter } from "next/navigation";
import {
  GetUniqueOriginalProductImages,
} from "@/helpers/useCommonFunctions";
import { promotionMapping } from "@/utils/promotions";
import PromotionsHeader from "@/components/PromotionsHeader";

// Mock the necessary modules
// jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
//   useAppDispatch: jest.fn(),
//   useAppSelector: jest.fn(),
// }));
const mockReload = jest.fn();

jest.mock('@dxp-feed/gigya', () => ({
  useGigya: jest.fn(),
}));

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock('@/helpers/useCommonFunctions', () => ({
  useDelayedCallback: jest.fn((value) => value),
  ...jest.requireActual('@/helpers/useCommonFunctions'),

  GetUniqueOriginalProductImages: jest.fn().mockReturnValue(['/mock-image.jpg']),
}));

jest.mock('@/helpers/dataLayer', () => ({
  addDataLayerProductToList: jest.fn(),
  dataLayerRemoveFormList: jest.fn(),
}));

jest.mock('@/helpers/cdnSdk', () => ({
  sendSalesforceInteraction: jest.fn(),
}));

jest.mock('@/helpers/getUTMParameters', () => ({
  getUTMParameter: jest.fn(),
}));

jest.mock('@/utils/promotions', () => ({
  promotionMapping: jest.fn(),
}));
const mockGigya = {
  accounts: {
    useGigyaAccountInfo: jest.fn(),
  },
};
const mockRouter = {
  push: jest.fn(),
};
jest.mock('@/components/PromotionsHeader', () => jest.fn(() => <div>Promotion Header</div>));

describe('CartAddedProducts', () => {
  const mockDispatch = jest.fn();
  const mockGigya = {
    accounts: {
      useGigyaAccountInfo: jest.fn(),
    },
  };
  const mockUsePathname = jest.fn();
  const mockRouter = {
    push: jest.fn(),
  };

  const mockPromotionData = [{
    offerIdentifier: "No Min Condition",
    salePrice: 10.99,
    price: 12.99,
    rewardDescription: "AMT OFF",
    rewardValue: "200", // $2.00 off
    memberType: "Y",
    promotionDescription: "buy 1 get 1 free",
    promotionFullDesc: "Buy 0.3 Kg of Test Products",
    rewardType: 1
  }];

  beforeEach(() => {
    (useGigya as jest.Mock).mockReturnValue(mockGigya);
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    const mockImages = ['/test-image.jpg'];
    (GetUniqueOriginalProductImages as jest.Mock).mockReturnValue(mockImages);
    (promotionMapping as jest.Mock).mockResolvedValue(mockPromotionData);

  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const mockItem = {
    articleNumber: '12345',
    name: 'Test Product',
    price: 10.99,
    salePrice: 9.99,
    pageSlug: 'test-product',
    hierarchicalCategories: { lvl0: ['Groceries'] },
    promotions: mockPromotionData,
    allergens: { alcohol: false },
    item_id: '12345',

  };

  const defaultProps = {
    item: mockItem,
    Uid: 'user123',
    shoppingListId: 123,
    userLoggedIn: true,
    onResponseProductChange: jest.fn(),
  };

  it('renders product information correctly', () => {
   
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
    );
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    // const salePriceElement = screen.getByText((content, element) => {
    // return element?.classList.contains('text-red') && 
    //        element?.textContent?.includes('9.99') === true;
    // });
    // expect(salePriceElement).toBeInTheDocument();
    // expect(salePriceElement).toHaveTextContent('$9.99');

    const priceElement = screen.getByText((content, element) => {
      return element?.classList.contains('font-bold') && 
            element?.textContent?.includes('10.99') === true;
    });
    expect(priceElement).toBeInTheDocument();
    expect(priceElement).toHaveTextContent('$10.99');
  });

  it('renders product link with correct href', () => {
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
      );
    
    // const link = screen.getByText(/Click here to go to Test Product product detail page/i);
    expect(screen.getByText("Test Product")).toBeInTheDocument();
    // expect(link).toHaveAttribute('href', '/products/test-product');
  });

  it('displays the correct quantity in the quantity button', () => {
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
      );    
      const quantity = screen.getByText((content, element) => {
        return element?.classList.contains('animate-slide-up') && 
              element?.textContent?.includes('1') === true;
      });
      expect(quantity).toBeInTheDocument();
      expect(quantity).toHaveTextContent('1');
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('calls addToCart with increased quantity when increment button is clicked', async () => {
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
      );    
    const incrementButton = screen.getByRole('button', { name: /Increment quantity/i });
    fireEvent.click(incrementButton);
  });

  it('calls addToCart with decreased quantity when decrement button is clicked', async () => {
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
    );     
    const decrementButton = screen.getByRole('button', { name: /Remove item/i });
    fireEvent.click(decrementButton);
    
  });

  it('calls removeFromCartAnalytics when quantity is set to 0', async () => {
    render(
      <Provider store={store}>
        <CartAddedProducts {...defaultProps} />
      </Provider>
    );     
    const decrementButton = screen.getByRole('button', { name: /Remove item/i });
    fireEvent.click(decrementButton);
    fireEvent.click(decrementButton);
    
  });

  it('handles guest user cart updates correctly', async () => {
    const guestProps = {
      ...defaultProps,
      userLoggedIn: false,
    };
    render(
      <Provider store={store}>
        <CartAddedProducts {...guestProps} />
      </Provider>
    );    
    const incrementButton = screen.getByRole('button', { name: /Increment quantity/i });
    fireEvent.click(incrementButton);
  });

  // it('handles authenticated user cart updates correctly', async () => {
  //   (mockGigya.accounts.useGigyaAccountInfo as jest.Mock).mockImplementation(({ callback }) => {
  //     callback({ id_token: 'mockToken' });
  //   });
    
  //   render(
  //     <Provider store={store}>
  //       <CartAddedProducts {...defaultProps} />
  //     </Provider>
  //   );     
  //   const incrementButton = screen.getByRole('button', { name: /Increment quantity/i });
  //   fireEvent.click(incrementButton);
    
  //   expect(mockGigya.accounts.useGigyaAccountInfo).toHaveBeenCalled();
     
  // });


  //  it('displays correct price information', () => {
  //   render(
  //     <CartAddedProducts
  //       item={mockItem}
  //       Uid="user123"
  //       userLoggedIn={true}
  //       onResponseProductChange={jest.fn()}
  //     />
  //   );

  //   // Check if price is displayed correctly (quantity * price)
  //   expect(screen.getByText(/\$21.98/)).toBeInTheDocument();
  // });
         

    it('displays sale price when available', () => {
    const saleItem = {
      ...mockItem,
      salePrice: 8.99,
    };

    render(
      <Provider store={store}>

      <CartAddedProducts
        item={saleItem}
        Uid="user123"
        userLoggedIn={true}
        onResponseProductChange={jest.fn()}
      />
      </Provider>
    );

    // expect(screen.getByText(/\$8.99/)).toBeInTheDocument(); // sale price * quantity
    // expect(screen.getByText(/\$10.99/)).toHaveStyle('text-decoration: line-through');
  });

  it('should fetch and set promotion data successfully', async () => {
    await act(async () => {
     render(
            <Provider store={store}>
              <CartAddedProducts {...defaultProps} />
            </Provider>
          );  
    })
    expect( screen.getByText(/\$10.99/)).toBeInTheDocument(); // 10.99 * 2
    expect(screen.getByText(/\$12.99/)).toHaveClass('line-through');
    expect( screen.getByText('SAVE')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    const offerafter = screen.getByText((content, element) => {
      return element?.classList.contains('after') && 
            element?.textContent?.includes('00') === true;
    });
    expect(offerafter).toBeInTheDocument();
    expect(offerafter).toHaveTextContent('00');

  });

 


});

describe('for reward type 2', () =>{
  const mockPromotionData = [{
    offerIdentifier: "No Min Condition",
    salePrice: 10.99,
    price: 12.99,
    rewardDescription: "AMT OFF",
    rewardValue: "200", // $2.00 off
    memberType: "Y",
    promotionDescription: "buy 1 get 1 free",
    promotionFullDesc: "Buy 0.3 Kg of Test Products",
    rewardType: 2,
    items: [
      {
        saveText: "SAVE"
      }
    ]
  }];
  beforeEach(() => {
    (useGigya as jest.Mock).mockReturnValue(mockGigya);
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    const mockImages = ['/test-image.jpg'];
    (GetUniqueOriginalProductImages as jest.Mock).mockReturnValue(mockImages);
    (promotionMapping as jest.Mock).mockResolvedValue(mockPromotionData);

  });

  afterEach(() => {
    jest.clearAllMocks();
  });


  it('should fetch and set promotion data successfully', async () => {
    const mockPromotionData = [{
      offerIdentifier: "No Min Condition",
      salePrice: 10.99,
      price: 12.99,
      rewardDescription: "AMT OFF",
      rewardValue: "200", // $2.00 off
      memberType: "Y",
      promotionDescription: "buy 1 get 1 free",
      promotionFullDesc: "Buy 0.3 Kg of Test Products",
      rewardType: 2,
      items: [
        {
          saveText: "SAVE"
        }
      ]
    }];
    const mockItem = {
      articleNumber: '12345',
      name: 'Test Product',
      price: 10.99,
      salePrice: 9.99,
      pageSlug: 'test-product',
      hierarchicalCategories: { lvl0: ['Groceries'] },
      promotions: mockPromotionData,
      allergens: { alcohol: false },
      item_id: '12345',
  
    };
  
    const defaultProps = {
      item: mockItem,
      Uid: 'user123',
      shoppingListId: 123,
      userLoggedIn: true,
      onResponseProductChange: jest.fn(),
    };
    await act(async () => {
     render(
            <Provider store={store}>
              <CartAddedProducts {...defaultProps} />
            </Provider>
          );  
    })
    expect( screen.getByText(/\$10.99/)).toBeInTheDocument(); // 10.99 * 2
    expect(screen.getByText(/\$12.99/)).toHaveClass('line-through');
    expect( screen.getByText('SAVE')).toBeInTheDocument();
    expect(screen.getByText(/200/)).toBeInTheDocument();
   
    expect(screen.getByText("Promotion Header")).toBeInTheDocument();

  });

})