---
title: "在 Raspberry Pi 上安装 Home Assistant Container"
description: "使用 Docker 在 Raspberry Pi 上安装 Home Assistant Container 的说明。"
installation_type: raspberrypi-other
related:
  - docs: /installation/raspberrypi/
    title: 在 Raspberry Pi 上安装 Home Assistant OS
---

{% comment %}
Included section for this page is located under source/_includes/installation
{% endcomment %}

{% assign board = "Raspberry Pi" %}
{% assign installation_media = "SD card" %}

虽然我们推荐使用 {% term "Home Assistant Operating System" %}，但您也可以使用 {% term "Home Assistant Container" %} 方法来安装 Home Assistant。在继续之前，请注意它与 {% term "Home Assistant Operating System" %} 相比的限制和差异。您可以在[安装页面](/home-assistant/installation/#about-installation-types)上找到更多信息。最值得注意的是，<a href="/home-assistant/docs/apps-and-integrations/#apps">应用（apps）</a>仅在 Home Assistant Operating System 上可用。

{% include installation/container.md %}
