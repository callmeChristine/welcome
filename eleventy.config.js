export default function (eleventyConfig) {

    // 1. Ignore folders Eleventy shouldn't process
    eleventyConfig.ignores.add("node_modules/**");
    eleventyConfig.ignores.add("_site/**");
    eleventyConfig.ignores.add("_includes/**");
    eleventyConfig.ignores.add("README.md");
    eleventyConfig.ignores.add("_post-template.md");

    // 2. Copy existing website assets
    eleventyConfig.addPassthroughCopy("style.css");
    eleventyConfig.addPassthroughCopy("favicon.svg");

    // 3. Copy existing HTML pages
    eleventyConfig.addPassthroughCopy("index.html");
    eleventyConfig.addPassthroughCopy("about");
    eleventyConfig.addPassthroughCopy("projects");

    // 4. Format article dates
    eleventyConfig.addFilter("date", (dateObj) => {
        return new Intl.DateTimeFormat("en-GB", {
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }).format(dateObj);
    });

    // Format exact publication dates
eleventyConfig.addFilter("fullDate", (dateObj) => {
    return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    }).format(dateObj);
});
// Generate automatic article previews
eleventyConfig.addFilter("preview", (content) => {
    if (!content) return "";

    const plainText = content
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const maxLength = 160;

    if (plainText.length <= maxLength) {
        return plainText;
    }

    return plainText.slice(0, maxLength).trimEnd() + "...";
});

// 5. Configure Eleventy folders and production URLs
return {
    pathPrefix: "/welcome/",
    dir: {
        input: ".",
        includes: "_includes",
        output: "_site"
    }
};
}
