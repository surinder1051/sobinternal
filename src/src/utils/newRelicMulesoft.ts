import newrelic from "newrelic";
import { hashCard } from "@/utils/encrypt";

interface MulesoftErrorResponse {
  error?: {
    details?: Array<{
      message: string;
      code: string;
    }>;
  };
}

interface MulesoftResponse {
  UID?: string;
  cardNumber?: string;
}

interface NewRelic {
  addCustomAttribute: (key: string, value: string) => void;
}

interface MulesoftLogger {
  logMulesoftError: (res: MulesoftErrorResponse) => void;
  logMulesoft: (res: MulesoftResponse) => void;
}

export function createMulesoftLogger(): MulesoftLogger {
  return {
    logMulesoftError(res: MulesoftErrorResponse): void {
      if (newrelic && res?.error?.details && res.error.details[0]) {
        newrelic.addCustomAttribute('response.body.error', res.error.details[0].message);
        newrelic.addCustomAttribute('response.body.errorCode', res.error.details[0].code);
      }
    },

    logMulesoft(res: MulesoftResponse): void {
      if (newrelic) {
        if (res?.cardNumber) {
          const hashedCardNumber = hashCard(res.cardNumber.slice(-10));
          newrelic.addCustomAttribute('enduser.lpCard', hashedCardNumber);
        }
        if (res?.UID) {
          newrelic.addCustomAttribute('enduser.id', res.UID);
        }
      }
    }
  };
}