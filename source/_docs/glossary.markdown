---
title: "术语表"
description: "Home Assistant 中最常用术语的定义：集成、实体、设备、自动化等。"
---

Home Assistant 有自己的一套词汇。其中大部分在日常使用中都会出现：集成、实体、设备、自动化、仪表盘。本页面是一个快速参考，说明每个术语的含义以及各部分如何协同工作。当您在文档或用户界面中看到不认识的术语时，可以回到这里查阅。

{% assign entries = site.data.glossary | sort_natural: 'term' %}
{% assign current_letter = '' %}

{% for entry in entries %}

{% assign first_letter = entry.term | slice: 0 %}
{% if first_letter != current_letter %}
{% assign current_letter = first_letter | upcase %}

## {{ current_letter }}

---

{% endif %}

### {{ entry.term }}

{{ entry.definition | markdownify }}

{%- if entry.link -%}

{{ "[Read more about " | append: "_" | append: entry.term | append: "_](" | append: entry.link | append: ")" | markdownify }}

{%- endif -%}

{% endfor %}
