---
title: "常见问题"
description: "Home Assistant 的常见问题"
regenerate: true
feedback: false
---

这是一份由社区整理的关于 Home Assistant 安装、设置和使用的常见问题（FAQ）列表。如果你想了解某个术语的详细信息，请查看[术语表](/home-assistant/docs/glossary/)。

{% assign faq = site.faq | sort: 'title' %}
{% assign categories = faq | map: 'ha_category' | uniq | sort %}

{% for category in categories %}

## {{ category }}

  {% for entry in faq %}
    {% if entry.ha_category == category %}

### {{ entry.title }}

{{entry.content}}
    {% endif %}
  {% endfor %}
{% endfor %}
