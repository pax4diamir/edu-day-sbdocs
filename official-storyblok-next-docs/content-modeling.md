# Content Modeling in Next.js | Storyblok Documentation
Learn how to handle different nestable and content type blocks, render rich text, and use story references to manage content globally.

Alternatively, in the existing space, create a new content type block `article` and an “Articles” folder with content. The article content type block should have the following fields:

*   `title`: Text
*   `content`: Rich text

Create an `article-overview` story as a page type content.

Finally, create a `featured-articles` nestable block with the following field:

*   `articles`: References

Add a new `featured-articles` block to the `body` field of the home story and select some articles to be featured.

Fetch and list all articles
---------------------------

[Section titled “Fetch and list all articles”](#fetch-and-list-all-articles)

Create a new `components/ArticleOverview.jsx` file to get all stories from this new content type.

```

import { getStoryblokApi } from '@/lib/storyblok';
import Link from 'next/link';
export default async function ArticleOverview() {
  const storyblokApi = getStoryblokApi();
  let articles = await storyblokApi.getAll('cdn/stories', {
    version: 'draft',
    starts_with: 'articles',
    content_type: 'article',
  });
  return (
    <div>
      <h1>Articles</h1>
      <ul>
        {articles.map((article) => (
          <li key={article.uuid}>
            <Link href={`/${article.full_slug}`}>{article.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
```


The `starts_with` parameter is being used to fetch stories from the “Articles” folder. The `content_type` parameter restricts the results to stories of the content type `article`, ensuring that the `article_overview` is excluded.

Now, the article overview page shows a list of links to all articles.

Create the article block
------------------------

[Section titled “Create the article block”](#create-the-article-block)

Add a new `components/Article.jsx` component to render the new article content type.

```

import { storyblokEditable, StoryblokServerRichText } from '@storyblok/react/rsc';
const Article = ({ blok }) => {
  return (
    <div className="article" {...storyblokEditable(blok)}>
      <h1>{blok.title}</h1>
      <p>
        <StoryblokServerRichText doc={blok.content} />
      </p>
    </div>
  );
};
export default Article;
```


To render rich text fields, use the `StoryblokServerRichText` component provided by the `@storyblok/react/rsc` module.

For client components only, import the `StoryblokRichText` component from `@storyblok/react`.

When clicking on links present in the article overview page, an article page renders correctly.

Handle referenced stories
-------------------------

[Section titled “Handle referenced stories”](#handle-referenced-stories)

In the `src/app/[...slug]/page.js` data file, use the `resolve_relations` parameter to receive the complete story object for referenced stories. Also add it as the `bridgeOptions` argument to `StoryblokStory`.

```

import { StoryblokStory } from '@storyblok/react/rsc';
import { getStoryblokApi } from '@/lib/storyblok';
export default async function Page({ params }) {
  const { slug } = await params;
  const fullSlug = slug ? slug.join('/') : 'home';
  const storyblokApi = getStoryblokApi();
  let { data } = await storyblokApi.get(`cdn/stories/${fullSlug}`, {
    version: 'draft',
    resolve_relations: 'featured-articles.articles',
  });
  return (
    <div>
      <StoryblokStory
        story={data.story}
        bridgeOptions={{
          resolveRelations: 'featured-articles.articles',
        }}
      />
    </div>
  );
}
```


Next, create a new `src/components/FeaturedArticles.jsx` component.

```

import { storyblokEditable } from '@storyblok/react';
export default function FeaturedArticles({ blok }) {
  return (
    <section {...storyblokEditable(blok)} className="featured-articles">
      <h2>Featured Articles</h2>
      <ul>
        {blok.articles.map((article) => (
          <li key={article.uuid}>
            <a href={`/${article.full_slug}`}>{article.name}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
```


Now, this component will render links to the featured articles on the home page of the project.

*   [Storyblok Rich Text fields reference](https://www.storyblok.com/docs/concepts/fields#rich-text)
*   [Storyblok Rich Text package](https://www.npmjs.com/package/@storyblok/richtext)
*   [Concepts - References](https://www.storyblok.com/docs/concepts/references)
*   [Concepts - Fields](https://www.storyblok.com/docs/concepts/fields)