import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://ufukenerji.com",
      lastModified: new Date(),
    },
    {
      url: "https://ufukenerji.com/home",
      lastModified: new Date(),
    },
    {
      url: "https://ufukenerji.com/about-us",
      lastModified: new Date(),
    },
    {
      url: "https://ufukenerji.com/contact",
      lastModified: new Date(),
    },
  ];
}
