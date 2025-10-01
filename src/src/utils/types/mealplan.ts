interface ErrorMessages {
  MEAL_PLAN_NOT_ADDED: string;
  MEAL_PLAN_ALREADY_EXIST: string;
  MEAL_PLAN_NOT_REMOVED:string;
  OFFLINE_ERROR: string;
  SERVER_ERROR:string;
  MEAL_PLAN_FETCH_FAILED:string;
  DATA_NOT_FOUND:string;
  NO_RECIPE_FOUND:string;
  NO_RECIPE_LIST_FOUND:string;
  MEAL_PLAN_COPY_FAILED:string;
  INVALID_EMAIL:string;
  MEAL_PLAN_LIMIT_EXCEED:string;
  MEAL_EXCEED_TITLE:string;
}
export interface MessagesType {
  MEAL_PLAN_ADDED: string;
  MEAL_PLAN_REMOVED: string;
  EMAIL_SENT: string;
  MEAL_PLAN_COPIED:string;
  ERROR_MESSAGE: ErrorMessages;
}
export interface MealPlanPayload {
  meal_type_id: string | number;
  user_id: string;
  recipe_id: string;
  schedule_date: string;
  banner: string;
}
