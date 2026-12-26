// id는 DB에 클릭 수를 저장하는 키입니다. 제목이나 주소를 바꿔도 id는 그대로 두세요.
export const links = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com" },
  { id: "blog", title: "Blog", url: "https://example.com/blog" },
];

export type ClickCounts = Record<string, number>;
