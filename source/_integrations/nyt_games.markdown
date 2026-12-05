---
description: 在 Home Assistant 中设置 NYT Games 的说明。
ha_release: '2024.10'
ha_domain: nyt_games
---

[NYT Games](https://www.nytimes.com/crosswords) {% term integration %} 集成会获取你在其每日谜题中的进度数据。

## 前提条件

在设置该集成之前，你需要从浏览器的开发者工具中获取令牌。

1. 在你的电脑上，访问 [NYT Games](https://www.nytimes.com/crosswords)。
2. 使用你的账户登录。
3. 通过右键点击或按 F12 打开开发者工具。
4. 打开网络（network）标签页并刷新页面。
5. 选择一个名称中包含 `.json` 的请求，然后转到 cookie 标签页。
6. 令牌可以在 `NYT-S` cookie 中找到。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Token:
  description: "`NYT-S` cookie 的值。要找到它，请按照[前提条件](#prerequisites)下的步骤操作。"
{% endconfiguration_basic %}

## 数据更新

该集成每 15 分钟对 The New York Times 进行一次 {% term polling polls %} 轮询。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
