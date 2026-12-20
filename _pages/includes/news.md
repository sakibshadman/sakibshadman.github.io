# News

<!-- News items live in _data/news.yml. The newest 8 show by default; items
     marked "older: true" appear when "See all news" is clicked. -->
<div class="news-inline" id="news-inline">
{% include news-items.html %}
<button type="button" class="news-more" id="news-more" aria-expanded="false">
  <span class="news-more__open">See all news</span><span class="news-more__close">Show less</span>
</button>
</div>
