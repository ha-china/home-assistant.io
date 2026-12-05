---
description: 如何将 Streamlabs Water 设备与 Home Assistant 集成的说明。
ha_release: '0.95'
ha_domain: streamlabswater
---

**StreamLabs** {% term integration %} 用于与 [StreamLabs 水监测设备](https://www.streamlabswater.com/)交互，以获取用水信息并管理设备的离家模式（away mode）。[StreamLabs Water API](https://developer.streamlabswater.com) 用于获取每日、每月和每年的用水量以及当前的离家模式。

{% important %}
StreamLabs Water API 的访问并非免费，您必须拥有支持 API 访问的 StreamPlus™ 订阅级别。更多信息请访问 [https://streamlabswater.com/subscription](https://streamlabswater.com/subscription)。
{% endimportant %}

Home Assistant 目前支持以下设备类型：

- 二进制传感器（binary sensor）
- 传感器（sensor）

在使用此集成之前，您需要按照 [StreamLabs API 入门部分](https://developer.streamlabswater.com/docs/getting-started.html)中的说明申请一个 API 密钥。请务必申请 API 密钥，而不是 OAuth 令牌。

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}
