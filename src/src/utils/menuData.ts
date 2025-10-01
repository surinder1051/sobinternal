export const megaMenu = [
  {
    title: "Shop By Department",
    url: "#",
        target: "_self",
    isDropdown: true,
    dropdown: [
      {
        title: "Seasonal",
        url: "#",
        target: "_self",
        isDropdown: true,
        bottomContent: false,
        dropdown: [
          { title: "Seasonal Produce", url: "/seasonal",
        target: "_self", isDropdown: false }
        ]
      },
      {
        title: "Featured Brands",
        url: "#",
        target: "_self",
        isDropdown: true,
        dropdown: [
          { title: "Compliments", url: "#",
        target: "_self", isDropdown: false},
          { title: "Panache", url: "#",
        target: "_self", isDropdown: false },
          { title: "Rachelle Béry: Wellness Boutique", url: "#",
        target: "_self", isDropdown: false }
        ]
      },
      {
        title: "Grocery",
        url: "#",
        target: "_self",
        isDropdown: true,
        bottomContent: true,
        dropdown: [
          {
            title: "Bread & Bakery",
            url: "#",
        target: "_self",
            isDropdown: true,
            dropdown: [
              {
                title: "Bread",
                url: "#",
        target: "_self",
                isDropdown: false},
              { title: "Bagels", url: "#",
        target: "_self", isDropdown: false },
              { title: "English Muffins", url: "#",
        target: "_self", isDropdown: false },
              { title: "Muffins", url: "#",
        target: "_self", isDropdown: false },
        { title: "Buns & Dinner Rolls", url: "#",
          target: "_self", isDropdown: false
         },
          { title: "Wraps, Pita & Flat Bread", url: "#",
            target: "_self", isDropdown: false},
            { title: "Desserts & Pastries", url: "#",
              target: "_self",isDropdown: false},
              { title: "Gluten-Free Bread & Bakery", url: "#",
                target: "_self", isDropdown: false },
              { title: "Bake at Home", url: "#",
                target: "_self", isDropdown: false }
            ]
          },
         
          { title: "Cheese & Deli", href: "#",   isDropdown: true,
            dropdown: [
              { title: "Cheese", url: "#",  isDropdown: false},
              { title: "Deli Meats", url: "#",
        target: "_self", isDropdown: false },
              { title: "Dips, Hummus & Sauces", url: "#",
        target: "_self", isDropdown: false },
              { title: "Charcuterie Jelly", url: "#",
        target: "_self", isDropdown: false },
              { title: "Deli Crackers", url: "#",
        target: "_self", isDropdown: false },
              { title: "Pizza Kits & Ingredients", url: "#",
        target: "_self", isDropdown: false},
              { title: "Party Trays", url: "#",
        target: "_self", isDropdown: false }
            ]
           },
          { title: "Meat", url: "#",
        target: "_self",  isDropdown: true,
        dropdown: [
          { title: "Beef & Veal", target: "_self", url: "#", isDropdown: false },
          { title: "Chicken", url: "#",
    target: "_self", isDropdown: false },
          { title: "Turkey", url: "#",
    target: "_self", isDropdown: false },
          { title: "Lamb", url: "#",
    target: "_self", isDropdown: false },
          { title: "Exotic Meats", url: "#",
    target: "_self", isDropdown: false },
          { title: "Burgers", url: "#",
    target: "_self", isDropdown: false},
          { title: "Pork", url: "#",
    target: "_self", isDropdown: false },
    { title: "Hot Dogs & Sausages", url: "#",
      target: "_self", isDropdown: false },
      { title: "Deli Meats", url: "#",
        target: "_self", isDropdown: false },
        { title: "Bacon", url: "#",
          target: "_self", isDropdown: false },
          { title: "Other Meats", url: "#",
            target: "_self", isDropdown: false }
        ]

      },
      { title: "Seafood", url: "#",
        target: "_self",  isDropdown: true,
        dropdown: [
          { title: "Fish", url: "#", target: "_self", isDropdown: false },
          { title: "Shrimp", url: "#",target: "_self", isDropdown: false },
          { title: "Crab", url: "#",target: "_self", isDropdown: false },
          { title: "Lobster", url: "#",target: "_self", isDropdown: false },
          { title: "Frozen Seafood", url: "#",target: "_self", isDropdown: false },
          { title: "Processed Seafood", url: "#",target: "_self", isDropdown: false},
          { title: "Shellfish", url: "#", target: "_self", isDropdown: false },
          { title: "Sushi", url: "#",target: "_self", isDropdown: false },
          { title: "Squid & Octopus", url: "#", target: "_self", isDropdown: false },
          { title: "Seafood Appetizers", url: "#",target: "_self", isDropdown: false },
          { title: "Other Seafood", url: "#",target: "_self", isDropdown: false }
        ]
      },
      { title: "Fruits & Vegetables", url: "#",  isDropdown: true,
        dropdown: [
          { title: "Fruits", url: "#", target: "_self", isDropdown: false },
          { title: "Vegetables", url: "#",target: "_self", isDropdown: false },
          { title: "Cut Fruits & Vegetables", url: "#",target: "_self", isDropdown: false },
          { title: "Packaged Salads & Dressing", url: "#",target: "_self", isDropdown: false },
          { title: "Herbs", url: "#",target: "_self", isDropdown: false },
          { title: "Refrigerated Juices, Smoothies & Kombucha", url: "#",target: "_self", isDropdown: false},
          { title: "Seasonal Ontario Produce", url: "#", target: "_self", isDropdown: false },
          { title: "Fresh Organic Fruits", url: "#",target: "_self", isDropdown: false },
          { title: "Fresh Organic Vegetables", url: "#", target: "_self", isDropdown: false }
        ]
      },
          { title: "Plant-Based", url: "#", isDropdown: true,
            dropdown: [
              { title: "Meat Alternatives", url: "#", isDropdown: false },
              { title: "Plant Based Dinners & Entrees", url: "#",target: "_self", isDropdown: false },
              { title: "Non-Dairy Milk & Cream", url: "#",target: "_self", isDropdown: false },
              { title: "Non-Dairy Cheese", url: "#", target: "_self", isDropdown: false },
              { title: "Non-Dairy Butter", url: "#", target: "_self", isDropdown: false },
              { title: "Non-Dairy Yogurt", url: "#", target: "_self", isDropdown: false},
              { title: "Non-Dairy Dips & Condiments", url: "#", target: "_self", isDropdown: false },
              { title: "Non-Dairy Frozen Dessert", url: "#",target: "_self", isDropdown: false },
              { title: "Tofu", url: "#", target: "_self", isDropdown: false },
              { title: "Veggie Burgers", url: "#",target: "_self", isDropdown: false },
              { title: "Soya", url: "#",target: "_self", isDropdown: false }
            ]
          },
          { title: "Dairy & Eggs", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Milk", url: "#", target: "_self", isDropdown: false },
              { title: "Cream & Creamers", url: "#",target: "_self", isDropdown: false },
              { title: "Butter & Margarine", url: "#",target: "_self", isDropdown: false },
              { title: "Yogurt", url: "#",target: "_self", isDropdown: false },
              { title: "Sour Cream", url: "#",target: "_self", isDropdown: false },
              { title: "Whipped Cream", url: "#",target: "_self", isDropdown: false},
              { title: "Eggs", url: "#", target: "_self", isDropdown: false }
            ]
          },
          { title: "Pantry", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Cereal & Breakfast", url: "#", target: "_self", isDropdown: false },
              { title: "Spreads, Syrup & Honey", url: "#",target: "_self", isDropdown: false },
              { title: "Crackers, Cookies & Desserts", url: "#",target: "_self", isDropdown: false },
              { title: "Baking & Cooking Ingredients", url: "#",target: "_self", isDropdown: false },
              { title: "Pasta, Noodles & Sauce", url: "#",target: "_self", isDropdown: false },
              { title: "Rice, Grains & Legumes", url: "#",target: "_self", isDropdown: false},
              { title: "Condiments", url: "#", target: "_self", isDropdown: false },

              { title: "Spices & Seasoning", url: "#", target: "_self", isDropdown: false },
              { title: "Marinades & Sauces", url: "#",target: "_self", isDropdown: false },
              { title: "Oils, Vinegars & Salad Dressing", url: "#",target: "_self", isDropdown: false },
              { title: "Canned & Pickled", url: "#",target: "_self", isDropdown: false },
              { title: "Soup & Broth", url: "#",target: "_self", isDropdown: false },
              { title: "Easy Prep Meals & Sides", url: "#",target: "_self", isDropdown: false}
            ]
          },

          { title: "Snacks & Candy", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Candy & Chocolate", url: "#", target: "_self", isDropdown: false },
              { title: "Chips", url: "#",target: "_self", isDropdown: false },
              { title: "Popcorn", url: "#",target: "_self", isDropdown: false },
              { title: "Energy, Granola and Cereal Bars", url: "#",target: "_self", isDropdown: false },
              { title: "Rice Cakes", url: "#",target: "_self", isDropdown: false },
              { title: "Nuts, Seeds and Trail Mixes", url: "#",target: "_self", isDropdown: false},
              { title: "Dried Fruit", url: "#", target: "_self", isDropdown: false },
              { title: "Jerky", url: "#", target: "_self", isDropdown: false },
              { title: "Pudding & Gelatin Snacks", url: "#",target: "_self", isDropdown: false },
              { title: "Fruit Flavoured Snacks", url: "#",target: "_self", isDropdown: false },
              { title: "Fruit Cups", url: "#",target: "_self", isDropdown: false },
              { title: "Cookies & Crackers", url: "#",target: "_self", isDropdown: false }
            ]
          },
          { title: "Beer, Wine & Ciders", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Beer", url: "#", target: "_self", isDropdown: false },
              { title: "Wine", url: "#",target: "_self", isDropdown: false },
              { title: "Ciders", url: "#",target: "_self", isDropdown: false },
              { title: "Coolers", url: "#",target: "_self", isDropdown: false },
              { title: "Non-Alcoholic Drinks", url: "#",target: "_self", isDropdown: false }
            ]
          },

          { title: "Drinks", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Coffee", url: "#", target: "_self", isDropdown: false },
              { title: "Tea & Hot Drinks", url: "#",target: "_self", isDropdown: false },
              { title: "Water", url: "#",target: "_self", isDropdown: false },
              { title: "Soft Drinks", url: "#",target: "_self", isDropdown: false },
              { title: "Fruit & Vegetable Juice", url: "#",target: "_self", isDropdown: false },
              { title: "Iced Tea & Lemonade", url: "#", target: "_self", isDropdown: false },
              { title: "Kombucha & Wellness", url: "#",target: "_self", isDropdown: false },
              { title: "Sports & Energy Drinks", url: "#",target: "_self", isDropdown: false },
              { title: "Mixes & Syrups", url: "#",target: "_self", isDropdown: false },
            ]
          },
          { title: "Frozen", url: "#",
            target: "_self", isDropdown: true,
            dropdown: [
                { title: "Frozen Meals, Entrees & Sides",target: "_self", url: "#", isDropdown: false },
                { title: "Frozen Appetizers & Snacks", url: "#",target: "_self", isDropdown: false },
                { title: "Frozen Pizza", url: "#",target: "_self", isDropdown: false },
                { title: "Frozen Meat & Seafood", url: "#",target: "_self", isDropdown: false },
                { title: "Frozen Fruits & Vegetables", url: "#", target: "_self", isDropdown: false },
                { title: "Ice Cream & Treats", url: "#",target: "_self", isDropdown: false},
                { title: "Frozen Bread & Breakfast", url: "#",target: "_self", isDropdown: false},
                { title: "Frozen Beverages & Ice", url: "#",target: "_self", isDropdown: false}
            ]
          
          },
          { title: "Ready To Eat", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Ready To Eat Entrees & Sides", url: "#", target: "_self", isDropdown: false },
              { title: "Soups", url: "#",target: "_self", isDropdown: false },
              { title: "Sushi", url: "#",target: "_self", isDropdown: false },
              { title: "Oliver & Bonacini Restaurant Meals", url: "#",target: "_self", isDropdown: false },
              { title: "Salads", url: "#",target: "_self", isDropdown: false },
              { title: "Lunch & Snack Kits", url: "#", target: "_self", isDropdown: false },
              { title: "Fresh Pasta & Pasta Sauce", url: "#",target: "_self", isDropdown: false },
              { title: "Pizza", url: "#",target: "_self", isDropdown: false },
              { title: "Snacks", url: "#",target: "_self", isDropdown: false },
              { title: "Entertaining Trays", url: "#",target: "_self", isDropdown: false }
            ]
          },
          { title: "International & Local Foods", url: "#",
            target: "_self",  isDropdown: true,
            dropdown: [
              { title: "Local", url: "#", target: "_self", isDropdown: false },
              { title: "International", url: "#", target: "_self", isDropdown: false }
            ]
          },
        ]
      },
      {
        title: "Home, Wellness, Beauty",
        url: "#",
        target: "_self",
        isDropdown: true,
        bottomContent: true,
        dropdown: [
          { title: "Baby", url: "#",
        target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Baby Food & Accessories", url: "#", target: "_self", isDropdown: false },
              { title: "Diapers & Accessories", url: "#", target: "_self", isDropdown: false },
              { title: "Baby Bath & Skin Care", url: "#",target: "_self", isDropdown: false },
              { title: "Baby Pain & Fever Relief", url: "#",target: "_self", isDropdown: false }
            ]
          },
          { title: "Pet", url: "#",target: "_self", isDropdown: true ,
        dropdown: [
          { title: "Cat Food & Accessories", url: "#", target: "_self", isDropdown: false },
          { title: "Dog Food & Accessories", url: "#", target: "_self", isDropdown: false },
          { title: "Other Pet Food & Accessories", url: "#",target: "_self", isDropdown: false },
          { title: "Pet Health Care & Supplements", url: "#",target: "_self", isDropdown: false }
        ] },
          { title: "Personal Care & Beauty", url: "#",target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Body, Skin & Lip Care", url: "#", target: "_self", isDropdown: false },
              { title: "Deodorant & Antiperspirant", url: "#", target: "_self", isDropdown: false },
              { title: "Feminine Products", url: "#",target: "_self", isDropdown: false },
              { title: "Hair Care", url: "#",target: "_self", isDropdown: false },
              { title: "Oral Care", url: "#", target: "_self", isDropdown: false },
              { title: "Shaving & Grooming", url: "#", target: "_self", isDropdown: false },
              { title: "Soap, Bath & Shower", url: "#",target: "_self", isDropdown: false },
              { title: "Beauty Products", url: "#",target: "_self", isDropdown: false }
            ] },
          { title: "Pharmacy & Wellness", url: "#", target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Medicine & Health", url: "#", target: "_self", isDropdown: false },
              { title: "Vitamins & Supplements", url: "#", target: "_self", isDropdown: false }
             
            ] },
          { title: "Kitchen & Household", url: "#",target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Food Wraps & Containers", url: "#", target: "_self", isDropdown: false },
              { title: "Kitchen Supplies", url: "#", target: "_self", isDropdown: false },
              { title: "Diet & Fitness", url: "#",target: "_self", isDropdown: false },
              { title: "Paper Products", url: "#",target: "_self", isDropdown: false },
              { title: "Cleaning", url: "#", target: "_self", isDropdown: false },
              { title: "Laundry", url: "#",target: "_self", isDropdown: false },
              { title: "Garbage Bags & Liners", url: "#",target: "_self", isDropdown: false },
              { title: "Air Fresheners & Deodorizers", url: "#", target: "_self", isDropdown: false },
              { title: "Home & Hardware", url: "#",target: "_self", isDropdown: false },
              { title: "Insect & Pest Control", url: "#",target: "_self", isDropdown: false },
              { title: "Bed & Bath", url: "#",target: "_self", isDropdown: false }
            ] },
         
          { title: "Floral & Garden", url: "#",target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Flowers", url: "#", target: "_self", isDropdown: false },
              { title: "Garden Care", url: "#", target: "_self", isDropdown: false },
              { title: "Garden Equipment", url: "#",target: "_self", isDropdown: false },
              { title: "Plants", url: "#",target: "_self", isDropdown: false }
            ] },
          { title: "Electronics", url: "#",target: "_self", isDropdown: false },
          { title: "Toys, Games & Party Supplies", url: "#",target: "_self", isDropdown: true ,
            dropdown: [
              { title: "Toys", url: "#", target: "_self", isDropdown: false },
              { title: "Games", url: "#", target: "_self", isDropdown: false },
              { title: "Party Supplies", url: "#",target: "_self", isDropdown: false }
            ] },
          { title: "Gift Cards", url: "#",target: "_self", isDropdown: false }
        ]
      }
    ]
  },
  {
    title: "Flyer & Offers",
    url: "#",
        target: "_self",
    isDropdown: true,
    dropdown: [
      { title: "Weekly Flyer", url: "/flyer",  isDropdown: false},
      { title: "Offers for You", url: "/offers", isDropdown: false },
      { title: "Contest", url: "#",
        target: "_self", isDropdown: false },
      { title: "About Scene+", url: "/sceneplus",
        target: "_self", isDropdown: false }
    ]
  },
  {
    title: "Our Services",
    url: "#",
        target: "_self",
    isDropdown: true,
    dropdown: [
      { title: "360Health Pharmacy & Wellness", url: "https://www.360healthpharmacy.ca/",
        target: "_blank", isDropdown: false,
       },
      { title: "Order Entertaining Platters", url: "https://www.sobeys.com/en/promotions/entertaining/",
        target: "_blank", isDropdown: false,
       }
    ]
  },
  {
    title: "Recipes & Meal Planning",
    url: "#",
        target: "_self",
    isDropdown: true,
    dropdown: [
      { title: "Discover Recipes", url: "/recipes",
        target: "_self", isDropdown: false },
      { title: "My Recipe Lists", url: "/recipes/my-recipe-lists", isDropdown: false },
      { title: "Inspiration", url: "#",
        target: "_self", isDropdown: false},
      { title: "Tips & Guides", url: "#",
        target: "_self", isDropdown: false }
    ]
  }
];
export const footerMenuData = [
  {
    title: "Customer Service",
    links: [
      { name: "Contact Us", url: "#" },
      { name: "FAQ", url: "#" },
      { name: "Recalls", url: "#" },
    ],
  },
  {
    title: "Sobeys",
    links: [
      { name: "Our History", url: "#" },
      { name: "Careers", url: "#" },
      { name: "Gift Cards", url: "#" },
      { name: "Sustainability", url: "#" },
      { name: "Press Room", url: "#" },
      { name: "Empire Company Ltd", url: "#" },
      { name: "Crombie REIT", url: "#" },
    ],
  },
  {
    title: "Ways to shop",
    links: [
      { name: "Shop online at Voila", url: "#" },
      { name: "Find a store", url: "#" },
      { name: "Sobeys", url: "#" },
      { name: "Safeway", url: "#" },
      { name: "FreshCo", url: "#" },
      { name: "Chalo FreshCo", url: "#" },
      { name: "IGA", url: "#" },
      { name: "Lawton Drugs", url: "#" },
      { name: "Foodland & Co-op", url: "#" },
      { name: "Thrifty Foods", url: "#" },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "OurPartTM", url: "#" },
      { name: "Local Supplier Connect", url: "#" },
      { name: "International Women’s Day", url: "#" },
      { name: "Community Action Fund", url: "#" },
      { name: "Sendial Program", url: "#" },
      { name: "Women Entrepreneurs", url: "#" },
      { name: "Community Programs", url: "#" },
    ],
  },
  {
    title: "What’s popular",
    links: [
      { name: "Weekly flyer", url: "#" },
      { name: "My Grocery Offers", url: "#" },
      { name: "Flyer Inspired Recipes", url: "#" },
      { name: "Scene+", url: "#" },
    ],
  },
];

