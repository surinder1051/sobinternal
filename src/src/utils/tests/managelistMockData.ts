export const MOCK_AEM_DISCLAIMER_DATA = {
  data: {
    shoppingListModelList: {
      items: [
        {
          customListHeading: "Custom List Items",
          customListAddButton: "Add new item",
          productsSortHeading: "Sort list items",
          productSortOptions: [
            "By Department",
            "Price (High to Low)",
            "Price (Low to High)",
            "Alphabetical",
          ],
          deleteListPrompt:
            "Are you sure you want to delete the following shopping list?",
          renameListPrompt: "Rename List",
          duplicateListPrompt: "Duplicate this shopping list?",
          listActionDropdown: [
            "Rename",
            "Delete",
            "Duplicate",
            "Download",
            "Print",
            "Share via E-mail",
            "Move Item",
          ],
          newList: "Add new",
          manageListHeading: "Manage Lists",
          shoppedItems: "Shopped",
          noListMessage: "You currently don’t have any lists saved.",
          addItemLabel: "Add Item",
          editListItemLabel: "Edit List Item",
          itemNameLabel: "Item Name",
          deleteItemLabel: "Delete Item",
          createAnywayLabel: "Create Anyway",
          loginLabel: "Login",
          addNewShoppingListLabel: "Add New Shopping List",
          nameYourShoppingListLabel: "Name your shopping list",
          cancelLabel: "Cancel",
          saveLabel: "Save",
          renameLabel: "Rename",
          confirmationLabel: "Yes, I'm sure",
          duplicateLabel: "Duplicate",
          lastUpdatedLabel: "Last updated",
          customListItemsLabel: "Custom List Items",
          emptyListMessage:
            "Your shopping list is currently empty. Start shopping to add items.",
          noProductsMessage: "No products available",
          itemLabel: "item",
          addShoppingListPlaceholder: "e.g Sunday BBQ",
          shoppingListLoginPrompt:
            "Your shopping list won't be saved unless you're signed in. Want to continue without saving?",
          addIngredientsToList: "Add substitute product",
          substituteProducts: {
            heading: "Pick a substitute if these item is out of stock.",
            buttonLabel: "Substitute Products",
          }
        }
      ]
    }
  }
}
export const MOCK_SHOPPING_LIST_AEM_DATA = {
  items: [
    {
      customListHeading: "Custom List Items",
      customListAddButton: "Add new item",
      productsSortHeading: "Sort list items",
      productSortOptions: [
        "By Department",
        "Price (High to Low)",
        "Price (Low to High)",
        "Alphabetical",
      ],
      deleteListPrompt:
        "Are you sure you want to delete the following shopping list?",
      renameListPrompt: "Rename List",
      duplicateListPrompt: "Duplicate this shopping list?",
      listActionDropdown: [
        "Rename",
        "Delete",
        "Duplicate",
        "Download",
        "Print",
        "Share via E-mail",
        "Move Item",
      ],
      newList: "Add new",
      manageListHeading: "Manage Lists",
      shoppedItems: "Shopped",
      noListMessage: "You currently don’t have any lists saved.",
      addItemLabel: "Add Item",
      editListItemLabel: "Edit List Item",
      itemNameLabel: "Item Name",
      deleteItemLabel: "Delete Item",
      createAnywayLabel: "Create Anyway",
      loginLabel: "Login",
      addNewShoppingListLabel: "Add New Shopping List",
      nameYourShoppingListLabel: "Name your shopping list",
      cancelLabel: "Cancel",
      saveLabel: "Save",
      renameLabel: "Rename",
      confirmationLabel: "Yes, I'm sure",
      duplicateLabel: "Duplicate",
      lastUpdatedLabel: "Last updated",
      customListItemsLabel: "Custom List Items",
      emptyListMessage:
        "Your shopping list is currently empty. Start shopping to add items.",
      noProductsMessage: "No products available",
      itemLabel: "item",
      addShoppingListPlaceholder: "e.g Sunday BBQ",
      shoppingListLoginPrompt:
        "Your shopping list won't be saved unless you're signed in. Want to continue without saving?",
      addIngredientsToList: "Add substitute product",
      substituteProducts: {
        heading: "Pick a substitute if these item is out of stock.",
        buttonLabel: "Substitute Products",
      }
    }
  ]
}

export const MOCK_MANAGEMENT_LIST_DATA = {
  isLoading: false,
  isError: false,
  errorMessage: "",
  userData: {
    userId: "",
    categoryId: "1753336641359",
  },
  itemsList: [
    {
      id: "1753336641359",
      user_id: "",
      name: "Example List",
      createdAt: "2025-07-24T05:57:21.359Z",
      sorting: "byDepartment",
      isAuthenticated: false,
    },
  ],
  isAuthenticated: false,
}

export const MOCK_EMAIL_SLICE_DATA = {
  isLoading: false,
  isError: false,
  isLoggedIn: false,
  message: "",
}

export const MOCK_CART_LIST_DATA = {
  isLoading: false,
  isError: false,
  listName: "Example List",
  cartProducts: {
    products: [
      {
        item_id: "991874_EA_0320",
        listType: "Product",
        quantity: 1,
        is_favourite: 0,
        is_shopped: 0,
        userId: "",
        createdAt: "2025-07-24T05:57:15.036Z",
        storeId: "0320",
      },
      {
        item_id: "997000_EA_0320",
        listType: "Product",
        quantity: 1,
        is_favourite: 0,
        is_shopped: 0,
        userId: "",
        createdAt: "2025-07-24T05:57:23.424Z",
        storeId: "0320",
      },
      {
        item_id: "997712_EA_0320",
        listType: "Product",
        quantity: 1,
        is_favourite: 0,
        is_shopped: 0,
        userId: "",
        createdAt: "2025-07-24T05:57:24.458Z",
        storeId: "0320",
      },
      {
        item_id: "955589_EA_0320",
        listType: "Product",
        quantity: 1,
        is_favourite: 0,
        is_shopped: 0,
        userId: "",
        createdAt: "2025-07-24T05:57:25.774Z",
        storeId: "0320",
      },
      {
        item_id: "955216_EA_0320",
        listType: "Product",
        quantity: 1,
        is_favourite: 0,
        is_shopped: 0,
        userId: "",
        createdAt: "2025-07-24T05:57:26.775Z",
        storeId: "0320",
      }
    ]
  },
  listId: "1753336641361",
  usersShoppingList: []
}