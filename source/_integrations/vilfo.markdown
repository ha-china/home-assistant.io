---
description: 将 Vilfo 路由器集成到 Home Assistant 的说明。
ha_release: '0.106'
ha_domain: vilfo
---

**Vilfo 路由器** {% term integration %} 集成允许您从 Home Assistant 观察 [Vilfo 路由器](https://www.vilfo.com) 的状态。

它目前支持以百分比报告设备的当前负载，以及以分钟为单位报告当前的运行时间。

{% include integrations/config_flow.md %}

## 获取访问令牌

API 的访问令牌可以通过 Vilfo 网页界面中名为“general”的面板获取。有关如何查找您的令牌的更多信息，请访问[官方 API 文档](https://www.vilfo.com/apidocs/#header-authorization)。

{% important %}
在 Vilfo 固件 1.0.13 版本中，当有新的登录到网页界面时，访问令牌会失效。为防止网页界面登录干扰 API 调用，您可以创建一个仅用于 API 目的的单独用户，并使用其访问令牌。
{% endimportant %}
