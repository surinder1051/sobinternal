import ImageWrapper from "@/components/ImageWrapper";

const fullWidthBannerSettings = {
  dots: true,
  arrows: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        prevArrow: (
          <ImageWrapper
            src="/home/leftarrowoffer.svg"
            width={50}
            height={50}
            className=""
            alt="prev"
          />
        ),
        nextArrow: (
          <ImageWrapper
            src="/home/rightarrowoffer.svg"
            width={50}
            height={50}
            className=""
            alt="next"
          />
        ),
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
        prevArrow: (
          <ImageWrapper
            src="/home/leftarrowoffer.svg"
            width={50}
            height={50}
            className=""
            alt="prev"
          />
        ),
        nextArrow: (
          <ImageWrapper
            src="/home/rightarrowoffer.svg"
            width={50}
            height={50}
            className=""
            alt="next"
          />
        ),
      },
    },
  ],
};

const gridSliderBannerSettings = {
  dots: true,
  arrows: true,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 5000,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const shopBannerSettings = {
  dots: true,
  arrow: true,
  slidesToShow: 6,
  slidesToScroll: 6,
  autoplay: false,
  autoplaySpeed: 2000,
  prevArrow: (
    <ImageWrapper
      src="/home/leftarrowoffer.svg"
      width={50}
      height={50}
      className=""
      alt="prev"
    />
  ),
  nextArrow: (
    <ImageWrapper
      src="/home/rightarrowoffer.svg"
      width={50}
      height={50}
      className=""
      alt="next"
    />
  ),
  responsive: [
    {
      breakpoint: 1279,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 6,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        arrows: false,
        centerMode: true,
        centerPadding: "60px",
        focusOnSelect: true,
        dots: false,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
        centerMode: true,
        centerPadding: "60px",
        focusOnSelect: true,
        dots: false,
      },
    },
    {
      breakpoint: 374,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        centerMode: true,
        centerPadding: "60px",
        focusOnSelect: true,
        dots: false,
      },
    },
  ],
};

const categorySettings = {
  dots: true,
  arrow: true,
  slidesToShow: 8,
  slidesToScroll: 4,
  autoplay: false,
  autoplaySpeed: 2000,
  prevArrow: (
    <ImageWrapper
      src="/home/leftarrowoffer.svg"
      width={50}
      height={50}
      className=""
      alt="prev"
    />
  ),
  nextArrow: (
    <ImageWrapper
      src="/home/rightarrowoffer.svg"
      width={50}
      height={50}
      className=""
      alt="next"
    />
  ),
  responsive: [
    {
      breakpoint: 1301,
      settings: {
        slidesToShow: 8,
        slidesToScroll: 5,
      },
    },
    {
      breakpoint: 1279,
      settings: {
        slidesToShow: 8,
        slidesToScroll: 5,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 4,
        arrows: false,
        centerMode: true,
        centerPadding: "60px",
        focusOnSelect: true,
        dots: false,
      },
    },
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: false,
        centerMode: true,
        centerPadding: "0px",
        focusOnSelect: true,
        dots: false,
      },
    },

    {
      breakpoint: 374,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        arrows: false,
        centerPadding: "0px",
        centerMode: true,
        focusOnSelect: true,
        dots: false,
      },
    },
  ],
};
const bannerSettings = {
  fullWidthBannerSettings,
  shopBannerSettings,
  categorySettings,
  gridSliderBannerSettings,
};

export default bannerSettings;
