---
title: "在社交媒体上关注我们"
description: "及时了解最新的 Home Assistant 新闻、技巧和社区亮点。在你喜爱的社交媒体平台上关注我们。"
sidebar: false
---

保持联系，不错过任何更新。在以下任一平台上关注 Home Assistant，即可获取最新的新闻、技巧、社区亮点和版本发布公告。

<div class="social-grid">
  {% for social in site.data.social_media %}
  <a href="{{ social.url }}" rel="me noopener noreferrer" target="_blank">
    <iconify-icon icon="{{ social.icon }}"></iconify-icon>
    <span>{{ social.title }}</span>
  </a>
  {% endfor %}
</div>
