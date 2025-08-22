exports.clasifyCategory = function (text) {
  let category = "";

  if (
    text.includes("payment") ||
    text.includes("invoice") ||
    text.includes("bill")
  ) {
    category = "billing";
  } else if (
    text.includes("login") ||
    text.includes("password") ||
    text.includes("error")
  ) {
    category = "tech";
  } else if (
    text.includes("delivery") ||
    text.includes("shipping") ||
    text.includes("courier")
  ) {
    category = "shipping";
  } else {
    category = "other";
  }

  return category;
};

exports.findMatchedArticles = (articles, text, category) => {
  let matchedArticles = [];
  for (let article of articles) {
    for (let tag of article.tags) {
      if (text.includes(tag.toLowerCase())) {
        matchedArticles.push(article);
        break; // stop checking more tags for this article
      }
    }
  }
  const article_ids = matchedArticles.map((el) => el._id);
  let draftReply = `We think your issue is related to ${category}.\nYou may find this article helpful: ${matchedArticles[0]?.title}\n${matchedArticles[0]?.body}`;

  return { article_ids, draftReply };
};
