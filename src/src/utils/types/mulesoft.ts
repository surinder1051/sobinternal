export interface MulesoftConfig {
    url: string,
    clientId: string,
    clientSecret: string,
    scope: string,
};

export interface MulesoftUrl {
    allOffersUrl: string,
    offerUrl: string,
    validateMemberUrl:string ,
    getMemberDetailUrl: string,
    linkAccountUrl: string,
    verificationCodeUrl: string,
    resendCodeUrl: string,
    memberInquireUrl: string,
    memberHistoryUrl:string,
    memberTransactionHistoryUrl:string
    memberHistoryLiteUrl:string,
}

export interface MulesoftUrlKey {
    allOffers:string,
    loadOffers: string,
    validateMember:string ,
    memberInquire: string
}