const fallback = {
  NEXT_PUBLIC_CAPTCHA_KEY: "6LfeSyUsAAAAAHUNk-NbZKDKe6YqXU5WJxh9iscC",
  NEXT_PUBLIC_OUR_APPLICATION: "https://play.google.com/store/apps",
  NEXT_PUBLIC_OUR_LOCATION:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.193460784485!2d85.32073757615186!3d27.711312476180435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef740a066ed089%3A0xaf7934e44a7b1e17!2sSRIYOG!5e0!3m2!1sen!2snp!4v1741059444503!5m2!1sen!2snp",
  NEXT_PUBLIC_OUR_LOCATION_DIRECTION:
    "https://www.google.com/maps/place/SRIYOG/@27.711185,85.323272,16z/data=!4m6!3m5!1s0x39ef740a066ed089:0xaf7934e44a7b1e17!8m2!3d27.7111849!4d85.3232716!16s%2Fg%2F11hbshgzmz?entry=tts&g_ep=EgoyMDI1MTIwMS4wIPu8ASoASAFQAw%3D%3D&skid=3876b84a-a371-4532-b369-fb8d01b4e9fc"
};

const captchaKey = String(process.env.NEXT_PUBLIC_CAPTCHA_KEY || fallback.NEXT_PUBLIC_CAPTCHA_KEY);
const ourLocation = String(process.env.NEXT_PUBLIC_OUR_LOCATION || fallback.NEXT_PUBLIC_OUR_LOCATION);
const ourApplication = String(process.env.NEXT_PUBLIC_OUR_APPLICATION || fallback.NEXT_PUBLIC_OUR_APPLICATION);
const ourLocationDirection = String(
  process.env.NEXT_PUBLIC_OUR_LOCATION_DIRECTION || fallback.NEXT_PUBLIC_OUR_LOCATION_DIRECTION
);

if (!captchaKey) console.error("Error: Missing env.NEXT_PUBLIC_CAPTCHA_KEY");
if (!ourLocation) console.error("Error: Missing env.NEXT_PUBLIC_OUR_LOCATION");
if (!ourApplication) console.error("Error: Missing env.NEXT_PUBLIC_OUR_APPLICATION");
if (!ourLocationDirection) console.error("Error: Missing env.NEXT_PUBLIC_OUR_LOCATION_DIRECTION");

export const ENV = {
  site: { application: { playStore: ourApplication }, location: { url: ourLocation, direction: ourLocationDirection } },
  captcha: { key: captchaKey }
} as const;
