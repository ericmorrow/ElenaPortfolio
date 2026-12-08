import createMDX from "@next/mdx";

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX({
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/ElenaPortfolio" : "",
  trailingSlash: true,
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  outputFileTracingRoot: process.cwd(),
});
