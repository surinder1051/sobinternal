import { Middleware } from "@reduxjs/toolkit";

const refineMiddleware: Middleware = () => (next) => (action: any) => {
  return next(action);
};

export default refineMiddleware;
