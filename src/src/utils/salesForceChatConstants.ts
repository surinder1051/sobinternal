const SF_IDs = {
  ECR_URL: "",
  SERVICE_URL: "",
  CONTENT_URL: "",
  DEPLOYMENT_ID: "",
  BUTTON_ID: "",
  AGENT_URL: "",
  AGENT_DEV_NAME: "",
  SFORCE_URL: "",
  CUSTOMER_CARE_URL: "",
  PREFIX_URL: "",
  CONNECTION_URL: "",
  AJAX_URL: "",
  PRIVACY_POLICY: "",
  SFORCE_USERNAME: "",
  SFORCE_PASSWORD: "",
  ORG_ID: "",
};

const salesForceLiveChatCons = (env: string) => {
  switch (env) {
    case "Dev":
      SF_IDs.PREFIX_URL = 'https://sobeys--uat--c.sandbox.vf.force.com';
      SF_IDs.CONNECTION_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/connection.js';
      SF_IDs.AJAX_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/apex.js';
      SF_IDs.SFORCE_URL = 'https://sobeys--uat.sandbox.my.salesforce.com';
      SF_IDs.CUSTOMER_CARE_URL = 'https://sobeys--uat.sandbox.my.salesforce-sites.com/customerCare';     
      SF_IDs.CONTENT_URL = 'https://c.la12s-core1.sfdc-58ktaz.salesforceliveagent.com/content';
      SF_IDs.DEPLOYMENT_ID = '5721D0000004DLr';
      SF_IDs.BUTTON_ID = '5731D0000004KK1';
      SF_IDs.AGENT_URL = 'https://d.la12s-core1.sfdc-58ktaz.salesforceliveagent.com/chat';
      SF_IDs.AGENT_DEV_NAME = 'EmbeddedServiceLiveAgent_Parent04Ig0000000CanSEAS_179e53b15cd';
      SF_IDs.ECR_URL = 'https://sobeys--uat.sandbox.my.salesforce.com/embeddedservice/5.0/esw.min.js';
      SF_IDs.SERVICE_URL = 'https://service.force.com';
      SF_IDs.PRIVACY_POLICY = 'https://www.sobeys.com/en/privacy-policy/';
      SF_IDs.SFORCE_USERNAME = "mochanna@deloitte.ca.uat";
      SF_IDs.SFORCE_PASSWORD = "Mohammedwac1937IOuwmiDrOZkd2UNZswRidDmKL";
      SF_IDs.ORG_ID = "00D1D00000019GO";

      break;
    case "Prod":
      SF_IDs.PREFIX_URL = 'https://sobeys--uat--c.sandbox.vf.force.com';
      SF_IDs.CONNECTION_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/connection.js';
      SF_IDs.AJAX_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/apex.js'; 
      SF_IDs.SFORCE_URL = 'https://sobeys.my.salesforce.com';
      SF_IDs.CUSTOMER_CARE_URL = 'https://sobeys.my.salesforce-sites.com/customerCare';
      SF_IDs.CONTENT_URL = 'https://c.la1-core1.sfdc-58ktaz.salesforceliveagent.com/content';
      SF_IDs.DEPLOYMENT_ID = '5721U0000009jRM';
      SF_IDs.BUTTON_ID = '5731U000000R2gs';
      SF_IDs.AGENT_URL = 'https://d.la1-core1.sfdc-58ktaz.salesforceliveagent.com/chat';
      SF_IDs.AGENT_DEV_NAME = 'EmbeddedServiceLiveAgent_Parent04Ig0000000CanSEAS_179e53b15cd';
      SF_IDs.ECR_URL = 'https://service.force.com/embeddedservice/5.0/esw.min.js';
      SF_IDs.SERVICE_URL = 'https://service.force.com';
      SF_IDs.PRIVACY_POLICY = 'https://www.sobeys.com/en/privacy-policy/';
      SF_IDs.SFORCE_USERNAME = "mochanna@deloitte.ca.uat";
      SF_IDs.SFORCE_PASSWORD = "Mohammedwac1937IOuwmiDrOZkd2UNZswRidDmKL";
      SF_IDs.ORG_ID = "00D1U0000012jGb";

      break;
    case "Qa":
    case "Stg":
      SF_IDs.PREFIX_URL = 'https://sobeys--uat--c.sandbox.vf.force.com';
      SF_IDs.CONNECTION_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/connection.js';
      SF_IDs.AJAX_URL = 'https://sobeys.lightning.force.com/soap/ajax/56.0/apex.js';
      SF_IDs.SFORCE_URL = 'https://sobeys--uat.sandbox.my.salesforce.com';
      SF_IDs.CUSTOMER_CARE_URL = 'https://sobeys--uat.sandbox.my.salesforce-sites.com/customerCare';  
      SF_IDs.CONTENT_URL = 'https://c.la12s-core1.sfdc-58ktaz.salesforceliveagent.com/content';
      SF_IDs.DEPLOYMENT_ID = '5721D0000004DLr';
      SF_IDs.BUTTON_ID = '5731D0000004KK1';
      SF_IDs.AGENT_URL = 'https://d.la12s-core1.sfdc-58ktaz.salesforceliveagent.com/chat';
      SF_IDs.AGENT_DEV_NAME = 'EmbeddedServiceLiveAgent_Parent04Ig0000000CanSEAS_179e53b15cd';
      SF_IDs.ECR_URL = 'https://sobeys--uat.sandbox.my.salesforce.com/embeddedservice/5.0/esw.min.js';
      SF_IDs.SERVICE_URL = 'https://service.force.com';
      SF_IDs.PRIVACY_POLICY = 'https://www.sobeys.com/en/privacy-policy/';
      SF_IDs.SFORCE_USERNAME = "mochanna@deloitte.ca.uat";
      SF_IDs.SFORCE_PASSWORD = "Mohammedwac1937IOuwmiDrOZkd2UNZswRidDmKL";
      SF_IDs.ORG_ID = "00D1D00000019GO";

      break;
    default:
      salesForceLiveChatCons("Dev");
      break;
  }
};

salesForceLiveChatCons(process.env.NEXT_PUBLIC_APP_ENV || "Dev");

export const SalesForceCons = SF_IDs;