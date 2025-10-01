const mockDefaultAzureCredential = jest.fn();

module.exports = {
  DefaultAzureCredential: mockDefaultAzureCredential,
  // Add other exports you use
  useIdentityPlugin: jest.fn(),
  InteractiveBrowserCredential: jest.fn(),
  
  // Mock any other required exports
  __esModule: true
};