export const GigyaScreenSet = {
  profile: {
    screenset: `${process.env.NEXT_PUBLIC_DEFAULT_BANNER}-ProfileUpdate${process.env.NEXT_PUBLIC_DXP_SCREENSET_SUFFIX}`,
    page: "gigya-update-profile-screen",
  },
  changePassword: {
    screenset: `${process.env.NEXT_PUBLIC_DEFAULT_BANNER}-RegistrationLogin${process.env.NEXT_PUBLIC_DXP_SCREENSET_SUFFIX}`,
    page: "gigya-reset-password-screen",
  },
  subscription: {
    screenset: `${process.env.NEXT_PUBLIC_DEFAULT_BANNER}-LiteRegistration${process.env.NEXT_PUBLIC_DXP_SCREENSET_SUFFIX}`,
    page: "gigya-subscribe-with-email-screen",
  },
  addcardScreen: {
    screenset: `${process.env.NEXT_PUBLIC_DEFAULT_BANNER}-ProfileUpdate${process.env.NEXT_PUBLIC_DXP_SCREENSET_SUFFIX}`,
    page: "gigya-add-card-screen",
  },
};
