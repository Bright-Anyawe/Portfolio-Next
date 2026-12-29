import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Parser from 'rss-parser';
import Reveal from '@/app/components/Reveal';

export const revalidate = 3600;

const postsDirectory = path.join(process.cwd(), 'posts');

function getLocalPosts() {
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data } = matter(fileContents);
    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      description: data.description as string,
      source: 'local',
      link: `/blog/${slug}`,
    };
  }).filter((post) => post.title);
}

async function getMediumPosts() {
  try {
    const parser = new Parser();
    const feed = await parser.parseURL('https://medium.com/feed/@brightanyawe5');
    return { posts: feed.items.map((item) => ({
      slug: item.guid || item.link,
      title: item.title || '',
      date: item.pubDate || '',
      description: item.contentSnippet || '',
      link: item.link,
      source: 'medium',
    })), error: false };
  } catch {
    return { posts: [], error: true };
  }
}

export default async function BlogPage() {
  const localPosts = getLocalPosts();
  const mediumResult = await getMediumPosts();
  const mediumPosts = mediumResult.posts;
  const allPosts = [...localPosts, ...mediumPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <>
      <section className="bg-sky">
        <div className="shell grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <Reveal now className="lg:col-span-8"><h1 className="h-page">Writing</h1></Reveal>
          <Reveal now order={1} className="lg:col-span-4">
            <p className="lead">Stories and lessons about people, work and character. I publish on <a href="https://medium.com/@brightanyawe5" target="_blank" rel="noopener noreferrer" className="link">Medium</a>.</p>
          </Reveal>
        </div>
      </section>
      <section className="section" aria-label="Articles">
        <div className="shell">
          {allPosts.length === 0 && (
            <p className="lead">{mediumResult.error ? 'Medium is not answering right now.' : 'No articles yet.'} You can also read <a href="/engineering-notes" className="link">my engineering notes</a>.</p>
          )}
          <ul className="space-y-14">
            {allPosts.map((post) => (
              <li key={post.slug}>
                <Reveal className="grid gap-3 lg:grid-cols-12 lg:gap-8">
                  <h2 className="h-item lg:col-span-5">
                    <a href={post.link} target={post.source === 'medium' ? '_blank' : undefined} rel={post.source === 'medium' ? 'noopener noreferrer' : undefined} className="decoration-2 underline-offset-4 hover:underline">{post.title}</a>
                  </h2>
                  <div className="lg:col-span-7">
                    <p className="line-clamp-3 max-w-[64ch] text-lg">{post.description}</p>
                    <p className="mt-2 font-semibold">{new Date(post.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
