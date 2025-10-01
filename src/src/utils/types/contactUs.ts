export interface ICustomerCare {
  cclist: ICustomerCareItem[];
  title: string;
  layout: string;
  ":type": string;
  [key: string]: any;
}

export interface ICustomerCareItem {
  label: string | null;
  description: string; // HTML content as a string
  link: string | null;
  linkTitle: string | null;
  fragmentPath: string | null;
  image: string | null;
  imagealt: string | null;
  target: string | null;
  ariaLabel: string | null;
  [key: string]: any;
}

export interface IBanner {
  title: string;
  description: string;
  image: string;
  linkType: string;
  ":type": string;
  [key: string]: any;
}
export interface ICompanyContactForm {
  ":type": string;
  storeplaceholder: string;
  sceneplussupport: string;
  textIsRich: string;
  subjectplaceholder: string;
  contactscenelinkTarget: string;
  firstnameplaceholder: string;
  emailplaceholder: string;
  phoneplaceholder: string;
  provinceList: string[];
  differentstoremsg: string; // Contains HTML as a string
  subissuetypetitle: string;
  messageplaceholder: string;
  provinceplaceholder: string;
  lastnameplaceholder: string;
  contactscenetitle: string;
  issuetypetitle: string;
  send: string;
  labelSubject: string;
  labelSubIssueType: string;
  labelPhone: string;
  labelStoreName: string;
  labelLastname: string;
  contactscenetitlelink: string;
  labelMessage: string;
  labelEmail: string;
  labelIssueType: string;
  labelProvince: string;
  labelFirstname: string;
  [key: string]: any;
}
export interface ITextComponent {
  id: string;
  text: string; // Contains HTML as a string
  richText: boolean;
  ":type": string;
  [key: string]: any;
}

export interface FormInputs {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  province: string;
  storeLocation: string;
  subject: string;
  description: string;
}
